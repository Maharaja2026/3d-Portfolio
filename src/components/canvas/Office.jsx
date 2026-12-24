import { useGLTF, useTexture, useVideoTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { animate, useMotionValue } from "framer-motion";
import { useEffect, useMemo } from "react";
import * as THREE from "three";

const MODEL = "/models/office.glb";
const GLASS_OPACITY = 0.42;
const GLASS_MESH = "Plane001_3";
// Props that pop in and out with the hero; the shell, desk and keyboard only fade.
const POP_NODES = ["LavaLamp", "WawaRug", "salameche", "iMac", "Screen", "plant", "Houseplant_7", "palm_tree_01", "Chair"];

export function Office({ visible, ...props }) {
  const { scene } = useGLTF(MODEL);
  const baked = useTexture("/textures/baked-2k.jpg");
  const screen = useVideoTexture("/textures/vscode.mp4");

  const materials = useMemo(() => {
    baked.flipY = false;
    baked.encoding = THREE.sRGBEncoding;
    baked.anisotropy = 4;
    // The screen mesh's UVs run right-to-left, so the recording is mirrored back.
    screen.wrapS = THREE.RepeatWrapping;
    screen.repeat.x = -1;
    screen.offset.x = 1;
    screen.generateMipmaps = false;
    screen.minFilter = THREE.LinearFilter;
    screen.magFilter = THREE.LinearFilter;
    screen.encoding = THREE.sRGBEncoding;
    screen.needsUpdate = true;
    // The texture already contains the lighting, so the room is rendered unlit.
    return {
      room: new THREE.MeshBasicMaterial({ map: baked, transparent: true, opacity: 0, toneMapped: false }),
      glass: new THREE.MeshBasicMaterial({
        map: baked,
        transparent: true,
        opacity: GLASS_OPACITY,
        depthWrite: false,
        toneMapped: false,
      }),
      // The screen plane is coplanar with the iMac's display face; without a depth
      // offset the two z-fight and the video flickers into stripes.
      screen: new THREE.MeshBasicMaterial({
        map: screen,
        toneMapped: false,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        polygonOffsetUnits: -4,
      }),
    };
  }, [baked, screen]);

  const pops = useMemo(() => {
    scene.traverse((child) => {
      if (!child.isMesh) return;
      if (child.name === "Screen" || child.parent?.name === "Screen") {
        child.material = materials.screen;
        child.renderOrder = 1;
      } else child.material = child.name === GLASS_MESH ? materials.glass : materials.room;
    });
    return POP_NODES.map((name) => scene.getObjectByName(name))
      .filter(Boolean)
      .map((node) => ({ node, base: node.scale.clone() }));
  }, [scene, materials]);

  useEffect(() => () => Object.values(materials).forEach((m) => m.dispose()), [materials]);

  const opacity = useMotionValue(0);
  const popScale = useMotionValue(0);

  useEffect(() => {
    const controls = [
      animate(opacity, visible ? 1 : 0, { duration: visible ? 0.9 : 0.5, ease: [0.22, 1, 0.36, 1] }),
      animate(popScale, visible ? 1 : 0, { type: "spring", stiffness: 160, damping: 18, delay: visible ? 0.15 : 0 }),
    ];
    const video = screen.image;
    if (visible) video?.play?.().catch(() => {});
    else video?.pause?.();
    return () => controls.forEach((c) => c.stop());
  }, [visible, opacity, popScale, screen]);

  useFrame(() => {
    const value = opacity.get();
    // Blending is only needed mid-fade; an opaque room skips sorting and overdraw.
    const fading = value < 0.999;
    if (materials.room.transparent !== fading) {
      materials.room.transparent = fading;
      materials.room.needsUpdate = true;
    }
    materials.room.opacity = value;
    materials.glass.opacity = value * GLASS_OPACITY;
    scene.visible = value > 0.001;
    const s = Math.max(popScale.get(), 0.0001);
    for (const { node, base } of pops) node.scale.set(base.x * s, base.y * s, base.z * s);
  });

  return <primitive object={scene} {...props} dispose={null} />;
}

useGLTF.preload(MODEL);
