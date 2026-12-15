
import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import HeadPeeker from "./HeadPeeker";

export default function Robot3D() {
  return (
    <div className="archive-robot">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
          failIfMajorPerformanceCaveat: false,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight
          position={[4, 5, 6]}
          intensity={1.5}
        />
        <pointLight
          position={[-4, 2, 3]}
          color="#ff5268"
          intensity={1.2}
        />

        <Suspense fallback={null}>
          <HeadPeeker />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
