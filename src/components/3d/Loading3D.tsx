"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function SpinningRing() {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (ring1Ref.current) {
      ring1Ref.current.rotation.y = clock.elapsedTime * 0.5;
      ring1Ref.current.rotation.x = clock.elapsedTime * 0.3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -clock.elapsedTime * 0.7;
      ring2Ref.current.rotation.z = clock.elapsedTime * 0.2;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = clock.elapsedTime * 0.5;
      ring3Ref.current.rotation.z = -clock.elapsedTime * 0.4;
    }
  });

  return (
    <>
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.5, 0.3, 16, 100]} />
        <meshStandardMaterial color="#3B82F6" emissive="#3B82F6" emissiveIntensity={0.5} />
      </mesh>
      
      <mesh ref={ring2Ref}>
        <torusGeometry args={[1.2, 0.3, 16, 100]} />
        <meshStandardMaterial color="#8B5CF6" emissive="#8B5CF6" emissiveIntensity={0.5} />
      </mesh>
      
      <mesh ref={ring3Ref}>
        <torusGeometry args={[0.9, 0.3, 16, 100]} />
        <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.5} />
      </mesh>
    </>
  );
}

export default function Loading3D() {
  return (
    <div className="w-64 h-64">
      <Canvas>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <pointLight position={[5, 5, 5]} intensity={1} />
          <SpinningRing />
        </Suspense>
      </Canvas>
    </div>
  );
}


