'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function FloatingGeometry({ position, args, color }: any) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float
      speed={2}
      rotationIntensity={1}
      floatIntensity={2}
    >
      <mesh ref={meshRef} position={position}>
        <sphereGeometry args={args} />
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.3}
          speed={1.5}
          roughness={0.4}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#d946ef" />
      <pointLight position={[10, 10, 5]} intensity={0.5} color="#0ea5e9" />

      <FloatingGeometry
        position={[-4, 2, -3]}
        args={[1, 32, 32]}
        color="#0ea5e9"
      />
      <FloatingGeometry
        position={[4, -2, -3]}
        args={[1.2, 32, 32]}
        color="#d946ef"
      />
      <FloatingGeometry
        position={[0, 0, -5]}
        args={[0.8, 32, 32]}
        color="#38bdf8"
      />
      <FloatingGeometry
        position={[-2, -3, -2]}
        args={[0.6, 32, 32]}
        color="#e879f9"
      />
      <FloatingGeometry
        position={[3, 3, -4]}
        args={[0.7, 32, 32]}
        color="#0284c7"
      />
    </>
  );
}

export function Scene3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        className="w-full h-full"
      >
        <Suspense fallback={null}>
          <Scene />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

