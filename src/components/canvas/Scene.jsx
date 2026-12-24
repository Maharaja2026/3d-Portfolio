import { Environment, Lightformer, useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { animate, useMotionValue } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { framerMotionConfig } from "../../config";
import { Avatar } from "./Avatar";
import { Office } from "./Office";

const CAMERA_POSITION = new THREE.Vector3(0, 3, 10);
const CAMERA_FOV = 42;

// Seated pose at the desk, in room-group coordinates of the original scene.
// The hip joint rests ~8cm above the cushion top (y ≈ 0.62); arm IK then plants the hands.
const SEATED = { x: 2.05, y: 0.21, z: 2.62, rotY: Math.PI - 1.2054, scale: 0.9 };

/** World point on the plane `z` that projects to the given NDC coordinates. */
function pointOnPlane(aspect, ndcX, ndcY, z) {
  const camera = new THREE.PerspectiveCamera(CAMERA_FOV, aspect, 0.1, 100);
  camera.position.copy(CAMERA_POSITION);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  const dir = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(camera).sub(camera.position).normalize();
  const t = (z - camera.position.z) / dir.z;
  return camera.position.clone().addScaledVector(dir, t);
}

const MODE_ANIMATION = {
  hero: "Typing",
  about: "Standing",
  experience: "Thankful",
  work: "Talking",
  skills: "Stretching",
  education: "Nodding",
  contact: "Waving",
};

function useLayout(isDesktop) {
  const { size, viewport } = useThree();
  return useMemo(() => {
    const aspect = size.width / size.height;
    if (isDesktop) {
      return {
        stage: aspect < 1.45 ? { x: viewport.width * 0.1, y: 0.05, scale: 0.64 } : { x: viewport.width * 0.085, y: 0.1, scale: Math.min(0.74, aspect * 0.435) },
        standing: pointOnPlane(aspect, 0.48, -0.86, 5.3),
        standingSide: pointOnPlane(aspect, 0.66, -0.86, 5.3),
      };
    }
    return {
      stage: { x: -1.15, y: 0.3, scale: Math.min(0.88, aspect * 0.72) },
      standing: null,
      standingSide: null,
    };
  }, [isDesktop, size.width, size.height, viewport.width]);
}

function useBlobShadowTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 128;
    const ctx = canvas.getContext("2d");
    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "rgba(17,17,19,0.55)");
    gradient.addColorStop(1, "rgba(17,17,19,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(canvas);
  }, []);
}

// Wrist offsets from the keyboard / mouse tops, in the avatar's local frame (+X left, +Z forward).
const LEFT_WRIST_OFFSET = new THREE.Vector3(0.07, 0.035, -0.07);
const RIGHT_WRIST_OFFSET = new THREE.Vector3(0, 0.035, -0.06);

/** World-space keyboard and mouse points the seated avatar's hands are planted on. */
function useDeskHandTargets(avatar) {
  const { scene: office } = useGLTF("/models/office.glb");
  const targets = useRef({ Left: new THREE.Vector3(), Right: new THREE.Vector3() });
  const anchors = useRef(null);
  const scratch = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    if (!avatar.current) return;
    if (!anchors.current) {
      office.updateWorldMatrix(true, true);
      const top = (name) => {
        const node = office.getObjectByName(name);
        if (!node) return null;
        const box = new THREE.Box3().setFromObject(node);
        const center = box.getCenter(new THREE.Vector3());
        return office.worldToLocal(new THREE.Vector3(center.x, box.max.y, center.z));
      };
      anchors.current = { Left: top("keyboard"), Right: top("Comp_Mouse") };
    }
    for (const [side, offset] of [["Left", LEFT_WRIST_OFFSET], ["Right", RIGHT_WRIST_OFFSET]]) {
      const anchor = anchors.current[side];
      if (!anchor) continue;
      office.localToWorld(scratch.copy(anchor));
      avatar.current.worldToLocal(scratch).add(offset);
      targets.current[side].copy(avatar.current.localToWorld(scratch));
    }
  });

  return targets;
}

export function Scene({ mode, isDesktop, reducedMotion, pointer }) {
  const layout = useLayout(isDesktop);
  const stage = useRef();
  const avatar = useRef();
  const handTargets = useDeskHandTargets(avatar);
  const shadow = useRef();
  const shadowTexture = useBlobShadowTexture();

  const roomVisible = isDesktop ? mode === "hero" : true;
  const standing = isDesktop && mode !== "hero" && mode !== "hidden";

  const pose = {
    x: useMotionValue(SEATED.x),
    y: useMotionValue(SEATED.y),
    z: useMotionValue(SEATED.z),
    rotY: useMotionValue(SEATED.rotY),
    scale: useMotionValue(SEATED.scale),
    shadow: useMotionValue(0),
  };

  const [animation, setAnimation] = useState("Typing");
  const previousMode = useRef(mode);

  useEffect(() => {
    const from = previousMode.current;
    previousMode.current = mode;
    if (mode === "hidden") return undefined;

    let target = SEATED;
    const wideStage = mode === "about" || mode === "contact";
    const anchor = wideStage ? layout.standing : layout.standingSide;
    if (standing && anchor) {
      const { stage: s } = layout;
      target = {
        x: (anchor.x - s.x) / s.scale,
        y: (anchor.y - s.y) / s.scale,
        z: anchor.z / s.scale,
        // Turned slightly toward the copy on the left while still facing the camera.
        rotY: mode === "contact" ? -0.22 : -0.32,
        scale: (wideStage ? 1.32 : 1.2) / s.scale,
      };
    }

    const settled = MODE_ANIMATION[mode] ?? (standing ? "Standing" : "Typing");
    const transition = reducedMotion ? { duration: 0 } : framerMotionConfig;

    if (!reducedMotion && from === "hidden" && standing) {
      pose.y.set(target.y + 3);
      pose.x.set(target.x);
      pose.z.set(target.z);
      pose.rotY.set(target.rotY);
      pose.scale.set(target.scale);
    }

    const controls = ["x", "y", "z", "rotY", "scale"].map((key) => animate(pose[key], target[key], transition));
    controls.push(animate(pose.shadow, standing ? 1 : 0, { duration: reducedMotion ? 0 : 0.6 }));

    // Only play the Falling transition when leaving/entering the desk; standing sections cross-fade directly.
    const crossesDesk = (from === "hero") !== (mode === "hero");
    if (reducedMotion || from === mode || !crossesDesk) {
      setAnimation(settled);
      return () => controls.forEach((c) => c.stop());
    }
    setAnimation("Falling");
    const timer = setTimeout(() => setAnimation(settled), 650);
    return () => {
      clearTimeout(timer);
      controls.forEach((c) => c.stop());
    };
    // Motion values are stable; re-run only when the target changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, standing, layout, reducedMotion]);

  useFrame((_, delta) => {
    if (avatar.current) {
      avatar.current.position.set(pose.x.get(), pose.y.get(), pose.z.get());
      avatar.current.rotation.set(0, pose.rotY.get(), 0);
      avatar.current.scale.setScalar(pose.scale.get());
    }
    if (shadow.current) shadow.current.material.opacity = pose.shadow.get() * 0.8;

    if (stage.current) {
      const follow = isDesktop && !reducedMotion && pointer.current;
      const targetY = follow ? pointer.current.x * 0.06 : 0;
      const targetX = follow ? -pointer.current.y * 0.025 : 0;
      stage.current.rotation.y = THREE.MathUtils.damp(stage.current.rotation.y, targetY, 3, delta);
      stage.current.rotation.x = THREE.MathUtils.damp(stage.current.rotation.x, targetX, 3, delta);
    }
  });

  return (
    <>
      {/* Built locally (no HDR download) so the avatar's PBR materials get soft studio reflections. */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 4, 6]} scale={[10, 5, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[-6, 2, 2]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} />
        <Lightformer form="rect" intensity={0.8} color="#c9ccff" position={[6, 2, -2]} rotation-y={-Math.PI / 2} scale={[6, 4, 1]} />
        <Lightformer form="rect" intensity={0.4} position={[0, -3, 0]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} />
      </Environment>
      <ambientLight intensity={0.35} />
      <directionalLight position={[-4, 6, 6]} intensity={1.1} />
      <directionalLight position={[5, 2, -4]} intensity={0.4} color="#c9ccff" />

      <group
        ref={stage}
        position={[layout.stage.x, layout.stage.y, 0]}
        scale={layout.stage.scale}
      >
        <group ref={avatar}>
          <Avatar
            animation={animation}
            lookAtPointer={standing && !reducedMotion}
            pointer={pointer}
            handTargets={standing ? null : handTargets}
          />
          <mesh ref={shadow} rotation-x={-Math.PI / 2} position-y={0.005} scale={[1.1, 0.7, 1]}>
            <planeGeometry />
            <meshBasicMaterial map={shadowTexture} transparent depthWrite={false} opacity={0} toneMapped={false} />
          </mesh>
        </group>
        <group position={[1.5, 0, 3]} scale={0.9} rotation-y={-Math.PI / 4}>
          <Office visible={roomVisible} />
        </group>
      </group>
    </>
  );
}
