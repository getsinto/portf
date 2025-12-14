"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function FloatingShape({ position, color, shape }: any) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = clock.elapsedTime * 0.5;
      meshRef.current.rotation.y = clock.elapsedTime * 0.3;
      meshRef.current.position.y = Math.sin(clock.elapsedTime + position[1]) * 0.5;
    }
  });

  const geometry = shape === "box" 
    ? new THREE.BoxGeometry(1, 1, 1)
    : new THREE.SphereGeometry(0.5, 32, 32);

  return (
    <mesh ref={meshRef} position={position}>
      {shape === "box" ? <boxGeometry args={[1, 1, 1]} /> : <sphereGeometry args={[0.5, 32, 32]} />}
      <meshStandardMaterial 
        color={color} 
        emissive={color} 
        emissiveIntensity={0.3}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  );
}

export default function Hero3DBackground() {
  const shapes = [
    { position: [-5, 2, -2], color: "#3B82F6", shape: "sphere" },
    { position: [5, -2, -3], color: "#8B5CF6", shape: "box" },
    { position: [0, 3, -1], color: "#F59E0B", shape: "sphere" },
    { position: [-3, -3, -2], color: "#10B981", shape: "box" },
    { position: [3, 2, -1], color: "#EF4444", shape: "sphere" },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden">
      <Canvas>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          
          {shapes.map((shape, index) => (
            <FloatingShape key={index} {...shape} />
          ))}
          
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Suspense>
      </Canvas>
    </div>
  );
}


