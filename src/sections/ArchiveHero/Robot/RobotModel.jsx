
import React, { useRef, useEffect, useState, useLayoutEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import * as THREE from "three";

const partsList = [
  { name: "Head", file: "/models/Head.glb" },
  { name: "L_Foot", file: "/models/l_foot.001.glb" },
  { name: "L_Hand", file: "/models/l_hand.glb" },
  { name: "L_Leg", file: "/models/l_leg.glb" },
  { name: "L_Palm", file: "/models/l_palm.glb" },
  { name: "L_Shoulder", file: "/models/l_shoulder.glb" },
  { name: "L_Thigh", file: "/models/l_thigh.glb" },
  { name: "R_Foot", file: "/models/r_foot.001.glb" },
  { name: "R_Hand", file: "/models/r_hand.glb" },
  { name: "R_Leg", file: "/models/r_leg.glb" },
  { name: "R_Palm", file: "/models/r_palm.glb" },
  { name: "R_Shoulder", file: "/models/r_shoulder.glb" },
  { name: "R_Thigh", file: "/models/r_thigh.glb" },
];

const HEAD_OFFSET = [0, -1, 0];

function PivotControls({ children, rotationRef, offset = HEAD_OFFSET }) {
  const boundsRef = useRef();
  const [pivot, setPivot] = useState([0, 0, 0]);

  useLayoutEffect(() => {
    if (!boundsRef.current) return;

    const bounds = new THREE.Box3().setFromObject(boundsRef.current);
    const center = new THREE.Vector3();
    bounds.getCenter(center);

    setPivot([
      center.x + offset[0],
      center.y + offset[1],
      center.z + offset[2],
    ]);
  }, [offset]);

  return (
    <group position={pivot} ref={rotationRef}>
      <group position={[-pivot[0], -pivot[1], -pivot[2]]}>
        <group ref={boundsRef}>{children}</group>
      </group>
    </group>
  );
}

export default function RobotModel() {
  const group = useRef();
  const headInnerRef = useRef();
  const bodyGroupRef = useRef();
  const partsRefs = useRef([]);
  const cubesRef = useRef([]);
  const robotCubesRef = useRef([]);

  const cubesGLTF = useGLTF("/models/robot_cubes.glb");
  const bodyGLTF = useGLTF("/models/body.glb");

  const headGLTF = useGLTF("/models/Head.glb");
  const lFootGLTF = useGLTF("/models/l_foot.001.glb");
  const lHandGLTF = useGLTF("/models/l_hand.glb");
  const lLegGLTF = useGLTF("/models/l_leg.glb");
  const lPalmGLTF = useGLTF("/models/l_palm.glb");
  const lShoulderGLTF = useGLTF("/models/l_shoulder.glb");
  const lThighGLTF = useGLTF("/models/l_thigh.glb");
  const rFootGLTF = useGLTF("/models/r_foot.001.glb");
  const rHandGLTF = useGLTF("/models/r_hand.glb");
  const rLegGLTF = useGLTF("/models/r_leg.glb");
  const rPalmGLTF = useGLTF("/models/r_palm.glb");
  const rShoulderGLTF = useGLTF("/models/r_shoulder.glb");
  const rThighGLTF = useGLTF("/models/r_thigh.glb");

  // Clone scenes so animation transforms don't modify cached GLTF scenes.
  const cubesScene = useMemo(
    () => cubesGLTF.scene.clone(true),
    [cubesGLTF.scene]
  );

  const bodyScene = useMemo(
    () => bodyGLTF.scene.clone(true),
    [bodyGLTF.scene]
  );

  const parts = useMemo(
    () => [
      { name: "Head", scene: headGLTF.scene.clone(true) },
      { name: "L_Foot", scene: lFootGLTF.scene.clone(true) },
      { name: "L_Hand", scene: lHandGLTF.scene.clone(true) },
      { name: "L_Leg", scene: lLegGLTF.scene.clone(true) },
      { name: "L_Palm", scene: lPalmGLTF.scene.clone(true) },
      { name: "L_Shoulder", scene: lShoulderGLTF.scene.clone(true) },
      { name: "L_Thigh", scene: lThighGLTF.scene.clone(true) },
      { name: "R_Foot", scene: rFootGLTF.scene.clone(true) },
      { name: "R_Hand", scene: rHandGLTF.scene.clone(true) },
      { name: "R_Leg", scene: rLegGLTF.scene.clone(true) },
      { name: "R_Palm", scene: rPalmGLTF.scene.clone(true) },
      { name: "R_Shoulder", scene: rShoulderGLTF.scene.clone(true) },
      { name: "R_Thigh", scene: rThighGLTF.scene.clone(true) },
    ],
    [
      headGLTF, lFootGLTF, lHandGLTF, lLegGLTF, lPalmGLTF,
      lShoulderGLTF, lThighGLTF, rFootGLTF, rHandGLTF,
      rLegGLTF, rPalmGLTF, rShoulderGLTF, rThighGLTF,
    ]
  );

  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" && window.innerWidth < 768
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Identify the loose cubes and the temporary robot inside the cubes scene.
  useLayoutEffect(() => {
    const looseCubes = [];
    const temporaryRobot = [];

    cubesScene.children.forEach((child) => {
      if (child.name.toLowerCase().includes("cube")) {
        looseCubes.push(child);
      } else {
        temporaryRobot.push(child);
      }
    });

    cubesRef.current = looseCubes;
    robotCubesRef.current = temporaryRobot;
  }, [cubesScene]);

  // Entrance and assembly animation.
  useLayoutEffect(() => {
    if (!group.current || !bodyGroupRef.current) return;

    const timeline = gsap.timeline({
      defaults: { overwrite: "auto" },
    });

    // Start the robot outside the right edge.
    gsap.set(group.current.position, { x: isMobile ? 6 : 8.5 });
    gsap.set(group.current.rotation, { y: -0.55, z: -0.08 });

    // Hide the body before assembly.
    gsap.set(bodyGroupRef.current.position, { y: -10 });
    gsap.set(bodyGroupRef.current.rotation, { y: Math.PI * 2 });

    // Scatter the individual parts.
    partsRefs.current.forEach((part, index) => {
      if (!part) return;

      gsap.set(part.position, {
        x: index % 2 === 0 ? -3.5 : 3.5,
        y: -10 - Math.random() * 3,
        z: (Math.random() - 0.5) * 5,
      });

      gsap.set(part.rotation, {
        x: Math.random() * 1.5,
        y: Math.random() * 1.5,
        z: Math.random() * 1.5,
      });
    });

    // Robot glides into the scene.
    timeline.to(group.current.position, {
      x: isMobile ? 1.9 : 3.1,
      duration: 2.4,
      ease: "power3.out",
    }, 0);

    timeline.to(group.current.rotation, {
      y: -0.05,
      z: 0,
      duration: 2.4,
      ease: "power2.out",
    }, 0);

    // The temporary cube structure falls away.
    [...cubesRef.current, ...robotCubesRef.current].forEach((object, index) => {
      timeline.to(object.position, {
        y: -18 - Math.random() * 5,
        duration: 1.5,
        ease: "power2.in",
      }, 0.3 + index * 0.015);
    });

    // Body arrives.
    timeline.to(bodyGroupRef.current.position, {
      x: 0,
      y: 0,
      z: 0,
      duration: 1.3,
      ease: "back.out(1.4)",
    }, 0.8);

    timeline.to(bodyGroupRef.current.rotation, {
      x: 0,
      y: 0,
      z: 0,
      duration: 1.3,
      ease: "power2.out",
    }, 0.8);

    // Arms and legs assemble.
    parts.forEach((part, index) => {
      if (part.name === "Head") return;

      const ref = partsRefs.current[index];
      if (!ref) return;

      const start = 1.2 + index * 0.09;

      timeline.to(ref.position, {
        x: 0,
        y: 0,
        z: 0,
        duration: 1.15,
        ease: "back.out(1.5)",
      }, start);

      timeline.to(ref.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 1.1,
        ease: "power2.out",
      }, start);
    });

    // Head arrives last, giving the assembly a little personality.
    const headIndex = parts.findIndex((part) => part.name === "Head");
    const headRef = partsRefs.current[headIndex];

    if (headRef) {
      timeline.to(headRef.position, {
        x: 0,
        y: 0,
        z: 0,
        duration: 1.3,
        ease: "elastic.out(1, 0.5)",
      }, 2.5);

      timeline.to(headRef.rotation, {
        x: 0,
        y: 0,
        z: 0,
        duration: 1.1,
        ease: "power2.out",
      }, 2.5);
    }

    return () => timeline.kill();
  }, [cubesScene, isMobile, parts]);

  // Head follows the pointer. The outer group gets a gentle idle float.
  useFrame((state) => {
    if (headInnerRef.current) {
      const targetY = state.pointer.x * 0.45;
      const targetX = -state.pointer.y * 0.25;

      headInnerRef.current.rotation.y = THREE.MathUtils.lerp(
        headInnerRef.current.rotation.y,
        targetY,
        0.06
      );

      headInnerRef.current.rotation.x = THREE.MathUtils.lerp(
        headInnerRef.current.rotation.x,
        targetX,
        0.06
      );
    }

    if (group.current) {
      const baseY = isMobile ? -2.8 : -2.5;
      group.current.position.y =
        baseY + Math.sin(state.clock.elapsedTime * 1.2) * 0.07;
    }
  });

  const position = isMobile ? [1.9, -2.8, 0] : [3.1, -2.5, 0];
  const scale = isMobile ? 0.25 : 0.5;

  return (
    <group
      ref={group}
      dispose={null}
      position={position}
      rotation={[0, -0.55, -0.08]}
      scale={scale}
    >
      <primitive object={cubesScene} />

      <group ref={bodyGroupRef}>
        <primitive object={bodyScene} />
      </group>

      {parts.map((part, index) => {
        if (part.name === "Head") {
          return (
            <group
              key={part.name}
              ref={(el) => (partsRefs.current[index] = el)}
            >
              <PivotControls rotationRef={headInnerRef}>
                <primitive
                  object={part.scene}
                  position={[-0.05, 0, 0.2]}
                />
              </PivotControls>
            </group>
          );
        }

        return (
          <group
            key={part.name}
            ref={(el) => (partsRefs.current[index] = el)}
          >
            <primitive object={part.scene} />
          </group>
        );
      })}
    </group>
  );
}

// Preload models.
useGLTF.preload("/models/robot_cubes.glb");
useGLTF.preload("/models/body.glb");
partsList.forEach((part) => useGLTF.preload(part.file));
