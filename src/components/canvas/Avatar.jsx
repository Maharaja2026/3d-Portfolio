import { useFBX, useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { AnimationMixer, MathUtils, Quaternion, Vector3 } from "three";

const MODEL = "/models/avatar.glb";
const GLB_CLIPS = {
  Typing: "/animations/typing.glb",
  Falling: "/animations/falling-idle.glb",
};
const FBX_CLIPS = {
  Standing: "/animations/Standing W_Briefcase Idle.fbx",
  Thankful: "/animations/Thankful.fbx",
  Talking: "/animations/Talking.fbx",
  Stretching: "/animations/Arm Stretching.fbx",
  Nodding: "/animations/Thoughtful Head Nod.fbx",
  Waving: "/animations/Waving.fbx",
};

const _bone = new Vector3();
const _effector = new Vector3();
const _from = new Vector3();
const _to = new Vector3();
const _delta = new Quaternion();
const _world = new Quaternion();
const _parent = new Quaternion();
const _shoulder = new Vector3();
const _elbow = new Vector3();
const _axis = new Vector3();
const _upperRest = new Quaternion();
const _lowerRest = new Quaternion();

/** Applies a world-space rotation `delta` to `bone`, keeping its parent fixed. */
function rotateBoneWorld(bone, delta) {
  bone.getWorldQuaternion(_world);
  bone.parent.getWorldQuaternion(_parent);
  bone.quaternion.copy(_parent.invert().multiply(delta.multiply(_world)));
  bone.updateMatrixWorld(true);
}

/** Rotates `bone` so `effector` points at the world-space `target`. */
function aimBone(bone, effector, target) {
  bone.getWorldPosition(_bone);
  effector.getWorldPosition(_effector);
  _from.subVectors(_effector, _bone).normalize();
  _to.subVectors(target, _bone).normalize();
  rotateBoneWorld(bone, _delta.setFromUnitVectors(_from, _to));
}

/**
 * Analytic two-bone IK: bends the elbow so the wrist can reach `target`, then aims the
 * shoulder at it. The elbow stays in the plane the animation put it in.
 */
function solveArm(upper, lower, hand, target, weight) {
  _upperRest.copy(upper.quaternion);
  _lowerRest.copy(lower.quaternion);

  upper.getWorldPosition(_shoulder);
  lower.getWorldPosition(_elbow);
  hand.getWorldPosition(_effector);
  const a = _shoulder.distanceTo(_elbow);
  const b = _elbow.distanceTo(_effector);
  const d = MathUtils.clamp(_shoulder.distanceTo(target), Math.abs(a - b) + 1e-4, a + b - 1e-4);

  _from.subVectors(_shoulder, _elbow).normalize();
  _to.subVectors(_effector, _elbow).normalize();
  _axis.crossVectors(_from, _to);
  if (_axis.lengthSq() > 1e-10) {
    _axis.normalize();
    const current = _from.angleTo(_to);
    const desired = Math.acos(MathUtils.clamp((a * a + b * b - d * d) / (2 * a * b), -1, 1));
    rotateBoneWorld(lower, _delta.setFromAxisAngle(_axis, desired - current));
  }
  aimBone(upper, hand, target);

  if (weight < 0.999) {
    // slerp() rather than slerpQuaternions(): the latter copies its first argument into
    // `this` before reading the second, which here is the same object.
    upper.quaternion.copy(_upperRest.slerp(upper.quaternion, weight));
    lower.quaternion.copy(_lowerRest.slerp(lower.quaternion, weight));
    upper.updateMatrixWorld(true);
  }
}

export function Avatar({ animation, lookAtPointer = false, pointer, handTargets }) {
  const group = useRef();
  const { nodes } = useGLTF(MODEL);
  const typing = useGLTF(GLB_CLIPS.Typing).animations[0];
  const falling = useGLTF(GLB_CLIPS.Falling).animations[0];
  const standing = useFBX(FBX_CLIPS.Standing).animations[0];
  const thankful = useFBX(FBX_CLIPS.Thankful).animations[0];
  const talking = useFBX(FBX_CLIPS.Talking).animations[0];
  const stretching = useFBX(FBX_CLIPS.Stretching).animations[0];
  const nodding = useFBX(FBX_CLIPS.Nodding).animations[0];
  const waving = useFBX(FBX_CLIPS.Waving).animations[0];

  const clips = useMemo(() => {
    const bones = new Set();
    nodes.Armature.traverse((child) => child.isBone && bones.add(child.name));
    // Mixamo clips carry tracks for leaf bones this rig lacks; three.js binds those to the
    // animation root, which spins and jitters the whole avatar. Bone offsets and scales
    // are also dropped so the clips cannot distort the rig's own proportions.
    const prepare = (clip, name) => {
      const copy = clip.clone();
      copy.name = name;
      copy.tracks = copy.tracks
        .map((track) => {
          const [rawBone, property] = track.name.split(".");
          const bone = rawBone.replace(/^mixamorig:?/i, "");
          if (!bones.has(bone)) return null;
          if (property !== "quaternion" && !(bone === "Hips" && property === "position")) return null;
          const next = track.clone();
          next.name = `${bone}.${property}`;
          // Mixamo FBX hip positions are in centimetres; convert to metres to match the GLB rig.
          if (bone === "Hips" && property === "position" && Math.abs(next.values[1] ?? 0) > 10) {
            for (let i = 0; i < next.values.length; i++) next.values[i] *= 0.01;
          }
          return next;
        })
        .filter(Boolean);
      return copy;
    };
    return [
      prepare(typing, "Typing"),
      prepare(standing, "Standing"),
      prepare(falling, "Falling"),
      prepare(thankful, "Thankful"),
      prepare(talking, "Talking"),
      prepare(stretching, "Stretching"),
      prepare(nodding, "Nodding"),
      prepare(waving, "Waving"),
    ];
  }, [nodes, typing, standing, falling, thankful, talking, stretching, nodding, waving]);

  // Owned here (not via useAnimations) so the clip is applied before the IK and head
  // corrections in the same frame callback; otherwise the mixer can overwrite them.
  const mixer = useMemo(() => new AnimationMixer(nodes.Armature), [nodes]);
  const actions = useMemo(() => Object.fromEntries(clips.map((clip) => [clip.name, mixer.clipAction(clip)])), [mixer, clips]);
  useEffect(
    () => () => {
      mixer.stopAllAction();
      clips.forEach((clip) => mixer.uncacheClip(clip));
    },
    [mixer, clips],
  );

  const maxAnisotropy = useThree((state) => state.gl.capabilities.getMaxAnisotropy());

  useEffect(() => {
    nodes.Armature.traverse((child) => {
      if (!child.isSkinnedMesh) return;
      // Skinned meshes animate outside their bind-pose bounds.
      child.frustumCulled = false;
      const material = child.material;
      for (const key of ["map", "normalMap", "roughnessMap", "metalnessMap", "aoMap"]) {
        const texture = material[key];
        if (texture && texture.anisotropy !== maxAnisotropy) {
          texture.anisotropy = maxAnisotropy;
          texture.needsUpdate = true;
        }
      }
    });
  }, [nodes, maxAnisotropy]);

  useEffect(() => {
    const action = actions[animation];
    if (!action) return undefined;
    action.reset().fadeIn(0.35).play();
    return () => {
      action.fadeOut(0.35);
    };
  }, [animation, actions]);

  const head = useMemo(() => nodes.Armature.getObjectByName("Head"), [nodes]);
  const headOffset = useRef({ x: 0, y: 0 });
  const arms = useMemo(
    () =>
      ["Left", "Right"].map((side) => ({
        side,
        upper: nodes.Armature.getObjectByName(`${side}Arm`),
        lower: nodes.Armature.getObjectByName(`${side}ForeArm`),
        hand: nodes.Armature.getObjectByName(`${side}Hand`),
      })),
    [nodes],
  );
  const ikWeight = useRef(0);

  useFrame((_, delta) => {
    mixer.update(delta);

    // Plant the hands after the clip has posed the arms.
    ikWeight.current = MathUtils.damp(ikWeight.current, handTargets && animation === "Typing" ? 1 : 0, 5, delta);
    if (handTargets && ikWeight.current > 0.001) {
      for (const arm of arms) {
        const target = handTargets.current?.[arm.side];
        if (!target || !arm.upper || !arm.lower || !arm.hand) continue;
        arm.upper.parent.updateWorldMatrix(true, false);
        arm.upper.updateMatrixWorld(true);
        solveArm(arm.upper, arm.lower, arm.hand, target, ikWeight.current);      }
    }

    if (!head) return;
    const follow = lookAtPointer && pointer?.current;
    const targetY = follow ? MathUtils.clamp(pointer.current.x, -1, 1) * 0.45 : 0;
    // Counteract the standing clip's downward head tilt and elevated camera so he makes eye contact.
    const basePitch = lookAtPointer ? -0.22 : 0;
    const targetX = basePitch + (follow ? MathUtils.clamp(-pointer.current.y, -1, 1) * 0.2 : 0);
    headOffset.current.y = MathUtils.damp(headOffset.current.y, targetY, 4, delta);
    headOffset.current.x = MathUtils.damp(headOffset.current.x, targetX, 4, delta);
    head.rotation.y += headOffset.current.y;
    head.rotation.x += headOffset.current.x;
  });

  return (
    <group ref={group} dispose={null}>
      <primitive object={nodes.Armature} />
    </group>
  );
}

useGLTF.preload(MODEL);
Object.values(GLB_CLIPS).forEach((clip) => useGLTF.preload(clip));
Object.values(FBX_CLIPS).forEach((clip) => useFBX.preload(clip));
