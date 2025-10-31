'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  Float, 
  MeshDistortMaterial, 
  OrbitControls,
  Sphere,
  Box,
  Torus,
  Octahedron,
  Stars,
  useTexture
} from '@react-three/drei';
import * as THREE from 'three';

// Particle System Component
function ParticleField() {
  const points = useRef<THREE.Points>(null);
  const particleCount = 300; // Reduced for better performance

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

      colors[i * 3] = Math.random();
      colors[i * 3 + 1] = Math.random() * 0.5 + 0.5;
      colors[i * 3 + 2] = 1;
    }

    return [positions, colors];
  }, []);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.05;
      points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Animated Geometric Shape
interface GeometricShapeProps {
  position: [number, number, number];
  type: 'sphere' | 'box' | 'torus' | 'octahedron';
  color: string;
  scale?: number;
  speed?: number;
}

function GeometricShape({ position, type, color, scale = 1, speed = 1 }: GeometricShapeProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * speed * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.3;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3;
    }
  });

  return (
    <Float
      speed={speed}
      rotationIntensity={0.5}
      floatIntensity={0.5}
    >
      <mesh ref={meshRef} position={position} scale={scale}>
        {type === 'box' && (
          <Box args={[1, 1, 1]}>
            <MeshDistortMaterial
              color={color}
              attach="material"
              distort={0.4}
              speed={2}
              roughness={0.2}
              metalness={0.8}
              emissive={color}
              emissiveIntensity={0.3}
            />
          </Box>
        )}
        {type === 'torus' && (
          <Torus args={[0.6, 0.2, 16, 32]}>
            <MeshDistortMaterial
              color={color}
              attach="material"
              distort={0.4}
              speed={2}
              roughness={0.2}
              metalness={0.8}
              emissive={color}
              emissiveIntensity={0.3}
            />
          </Torus>
        )}
        {type === 'octahedron' && (
          <Octahedron args={[1, 0]}>
            <MeshDistortMaterial
              color={color}
              attach="material"
              distort={0.4}
              speed={2}
              roughness={0.2}
              metalness={0.8}
              emissive={color}
              emissiveIntensity={0.3}
            />
          </Octahedron>
        )}
        {type === 'sphere' && (
          <Sphere args={[1, 32, 32]}>
            <MeshDistortMaterial
              color={color}
              attach="material"
              distort={0.4}
              speed={2}
              roughness={0.2}
              metalness={0.8}
              emissive={color}
              emissiveIntensity={0.3}
            />
          </Sphere>
        )}
      </mesh>
    </Float>
  );
}

// Mouse Interactive Sphere
function InteractiveSphere() {
  const sphereRef = useRef<THREE.Mesh>(null);
  const mousePos = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    if (sphereRef.current) {
      // Follow mouse with delay
      mousePos.current.x += (state.mouse.x * 2 - mousePos.current.x) * 0.05;
      mousePos.current.y += (state.mouse.y * 2 - mousePos.current.y) * 0.05;
      
      sphereRef.current.position.x = mousePos.current.x;
      sphereRef.current.position.y = mousePos.current.y;
      sphereRef.current.rotation.x += 0.01;
      sphereRef.current.rotation.y += 0.01;
    }
  });

  return (
    <mesh ref={sphereRef} position={[0, 0, -2]}>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshStandardMaterial
        color="#8b5cf6"
        wireframe
        transparent
        opacity={0.5}
      />
    </mesh>
  );
}

// Main Scene
function Scene() {
  return (
    <>
      {/* Luxury Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#8b5cf6" />
      <pointLight position={[-10, -10, -5]} intensity={1.2} color="#fbbf24" />
      <pointLight position={[10, 10, 5]} intensity={0.8} color="#a78bfa" />
      <spotLight
        position={[0, 5, 0]}
        angle={0.5}
        penumbra={1}
        intensity={0.7}
        color="#c4b5fd"
      />

      {/* Luxury Geometric Shapes */}
      <GeometricShape position={[-3, 1, -3]} type="sphere" color="#8b5cf6" speed={0.5} />
      <GeometricShape position={[3, -1, -4]} type="box" color="#fbbf24" scale={0.8} speed={0.6} />
      <GeometricShape position={[0, 2, -5]} type="torus" color="#a78bfa" scale={0.7} speed={0.5} />
      <GeometricShape position={[-2, -2, -2]} type="octahedron" color="#fcd34d" scale={0.6} speed={0.7} />

      {/* Particle Field */}
      <ParticleField />

      {/* Interactive Element */}
      <InteractiveSphere />

      {/* Background Stars - Reduced for performance */}
      <Stars
        radius={100}
        depth={50}
        count={2000}
        factor={4}
        saturation={0}
        fade
        speed={0.5}
      />
    </>
  );
}

export function AdvancedScene3D() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        className="w-full h-full"
        dpr={[1, 2]}
        performance={{ min: 0.5 }}
      >
        <Scene />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.2}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
          enableDamping={false}
        />
      </Canvas>
    </div>
  );
}

