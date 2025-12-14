"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { Suspense } from "react";

interface Scene3DProps {
  children?: React.ReactNode;
}

export default function Scene3D({ children }: Scene3DProps) {
  return (
    <div className="w-full h-screen">
      <Canvas>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          {children}
          <OrbitControls enableZoom={true} />
        </Suspense>
      </Canvas>
    </div>
  );
}


