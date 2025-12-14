"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Stars, Sphere } from "@react-three/drei";
import { Suspense } from "react";
import * as THREE from "three";

function FloatingSphere({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <Sphere position={position} args={[0.5, 32, 32]}>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} />
    </Sphere>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0">
      <Canvas>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={1} />
          
          {/* Floating orbs */}
          <FloatingSphere position={[-3, 2, 0]} color="#3B82F6" />
          <FloatingSphere position={[3, -2, 0]} color="#8B5CF6" />
          <FloatingSphere position={[0, 0, 2]} color="#F59E0B" />
          
          <Stars radius={300} depth={50} count={2000} factor={4} />
          
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Suspense>
      </Canvas>
    </div>
  );
}


