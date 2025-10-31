'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text3D, Center } from '@react-three/drei';
import * as THREE from 'three';

interface FloatingIcon3DProps {
  position: [number, number, number];
  icon: string;
  color: string;
  speed?: number;
}

function FloatingIcon3D({ position, icon, color, speed = 1 }: FloatingIcon3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.5;
    }
  });

  return (
    <Float
      speed={speed * 2}
      rotationIntensity={1}
      floatIntensity={2}
    >
      <mesh ref={meshRef} position={position}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshStandardMaterial
          color={color}
          metalness={0.8}
          roughness={0.2}
          emissive={color}
          emissiveIntensity={0.5}
        />
      </mesh>
    </Float>
  );
}

function IconsScene() {
  const icons = [
    { position: [-2, 1, 0] as [number, number, number], icon: '📸', color: '#0ea5e9', speed: 0.8 },
    { position: [2, -1, 0] as [number, number, number], icon: '🎥', color: '#d946ef', speed: 1.2 },
    { position: [0, 2, -1] as [number, number, number], icon: '📱', color: '#38bdf8', speed: 1 },
    { position: [-1.5, -1.5, -1] as [number, number, number], icon: '📊', color: '#e879f9', speed: 1.5 },
    { position: [1.5, 1.5, -1] as [number, number, number], icon: '📢', color: '#0284c7', speed: 0.9 },
  ];

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#d946ef" />

      {icons.map((icon, index) => (
        <FloatingIcon3D key={index} {...icon} />
      ))}
    </>
  );
}

export function FloatingIcons3D() {
  return (
    <div className="w-full h-64">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <IconsScene />
      </Canvas>
    </div>
  );
}

