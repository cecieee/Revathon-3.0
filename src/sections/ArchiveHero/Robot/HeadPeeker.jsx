import { useEffect, useMemo, useRef } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";

function normalizeModel(scene, targetSize) {
  const clone = scene.clone(true);

  const bounds = new THREE.Box3().setFromObject(clone);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();

  bounds.getSize(size);
  bounds.getCenter(center);

  const largestDimension =
    Math.max(size.x, size.y, size.z) || 1;

  return {
    scene: clone,
    scale: targetSize / largestDimension,
    center: center.toArray(),
    height: (size.y / largestDimension) * targetSize,
  };
}

function ModelPart({ scene, center }) {
  return (
    <primitive
      object={scene}
      position={[
        -center[0],
        -center[1],
        -center[2],
      ]}
    />
  );
}

export default function HeadPeeker() {
  const headRef = useRef();
  const lookRef = useRef();
  const pointer = useRef({ x: 0, y: 0 });
  const lastMove = useRef(0);
  const { viewport } = useThree();

  const { scene: headSource } = useGLTF(
    "/models/Head.glb"
  );

  // Capped at 2.1 (desktop size); shrinks on narrow screens
  const head = useMemo(
    () =>
      normalizeModel(
        headSource,
        Math.min(2.1, viewport.width * 0.42)
      ),
    [headSource, viewport.width]
  );

  // Track the cursor on the window (the canvas ignores pointer events)
  useEffect(() => {
    const handleMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
      lastMove.current = performance.now();
    };

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  // Follow the cursor, or sway gently when idle (always the case on touch screens)
  useFrame((state) => {
    if (!lookRef.current) return;

    const t = state.clock.elapsedTime;
    const idle = performance.now() - lastMove.current > 2500;

    const targetY = idle
      ? Math.sin(t * 0.8) * 0.35
      : pointer.current.x * 0.5;

    const targetX = idle
      ? Math.sin(t * 0.6 + 1) * 0.08
      : -pointer.current.y * 0.3;

    lookRef.current.rotation.y = THREE.MathUtils.lerp(
      lookRef.current.rotation.y,
      targetY,
      0.06
    );
    lookRef.current.rotation.x = THREE.MathUtils.lerp(
      lookRef.current.rotation.x,
      targetX,
      0.06
    );
  });

  // Peek-up / drop-down animation
  useEffect(() => {
    const headGroup = headRef.current;

    if (!headGroup) return;

    const halfHeight = viewport.height / 2;

    // Head enters exclusively from the bottom.
    const headVisibleY = -halfHeight + 0.85;
    const headHiddenY = -halfHeight - head.height;

    gsap.set(headGroup.position, {
      x: 0,
      y: headHiddenY,
      z: 0,
    });

    const timeline = gsap.timeline({
      repeat: -1,
      repeatDelay: 2.5,
    });

    // Peek up.
    timeline.to(headGroup.position, {
      y: headVisibleY,
      duration: 0.85,
      ease: "back.out(1.4)",
    });

    // Pause, then disappear.
    timeline.to({}, {
      duration: 1.5,
    });

    timeline.to(headGroup.position, {
      y: headHiddenY,
      duration: 0.65,
      ease: "power2.in",
    });

    return () => {
      timeline.kill();
    };
  }, [viewport.width, viewport.height, head.height]);

  return (
    <group ref={headRef} scale={head.scale}>
      <group ref={lookRef}>
        <ModelPart
          scene={head.scene}
          center={head.center}
        />
      </group>
    </group>
  );
}

useGLTF.preload("/models/Head.glb");