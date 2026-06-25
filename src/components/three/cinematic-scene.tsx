"use client";

import { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame, type ThreeElements } from "@react-three/fiber";
import {
  Float,
  Environment,
  ContactShadows,
  MeshTransmissionMaterial,
  AdaptiveDpr,
  Preload,
} from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";

function Monolith({
  position,
  args,
  color,
  metalness = 0.2,
  roughness = 0.4,
  rotation,
}: {
  position: [number, number, number];
  args: [number, number, number];
  color: string;
  metalness?: number;
  roughness?: number;
  rotation?: [number, number, number];
}) {
  const ref = useRef<THREE.Mesh>(null);
  return (
    <mesh
      ref={ref}
      position={position}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <boxGeometry args={args} />
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
      />
    </mesh>
  );
}

function GlassSlab({
  position,
  args,
  rotation,
}: {
  position: [number, number, number];
  args: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={args} />
      <MeshTransmissionMaterial
        thickness={1.2}
        roughness={0.05}
        transmission={0.95}
        ior={1.5}
        chromaticAberration={0.03}
        backside
        color="#2A3A2E"
        attenuationColor="#3D5142"
        attenuationDistance={1.5}
      />
    </mesh>
  );
}

function BrassRing({
  position,
  rotation,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
}) {
  return (
    <mesh position={position} rotation={rotation}>
      <torusGeometry args={[0.9, 0.04, 24, 80]} />
      <meshStandardMaterial
        color="#A88A57"
        metalness={0.9}
        roughness={0.25}
      />
    </mesh>
  );
}

function BrassPlate({
  position,
  rotation,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <cylinderGeometry args={[0.35, 0.35, 0.08, 48]} />
      <meshStandardMaterial color="#A88A57" metalness={0.95} roughness={0.2} />
    </mesh>
  );
}

function StoneSphere({
  position,
}: {
  position: [number, number, number];
}) {
  return (
    <mesh position={position} castShadow>
      <sphereGeometry args={[0.28, 48, 48]} />
      <meshStandardMaterial color="#8C8579" metalness={0.1} roughness={0.6} />
    </mesh>
  );
}

function Sculpture() {
  const group = useRef<THREE.Group>(null);
  const reduce = useReducedMotion();

  useFrame((state, delta) => {
    if (reduce || !group.current) return;
    // Slow, cinematic rotation
    group.current.rotation.y += delta * 0.08;
    // Subtle mouse parallax
    const mx = state.pointer.x * 0.15;
    const my = state.pointer.y * 0.08;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      my,
      0.04
    );
    group.current.position.x = THREE.MathUtils.lerp(
      group.current.position.x,
      mx,
      0.04
    );
  });

  return (
    <group ref={group} position={[0, 0, 0]} scale={1}>
      {/* Central charcoal monolith */}
      <Float speed={reduce ? 0 : 1.2} rotationIntensity={reduce ? 0 : 0.15} floatIntensity={reduce ? 0 : 0.4}>
        <Monolith position={[0, 0, 0]} args={[0.6, 2.4, 0.6]} color="#1C1B19" metalness={0.3} roughness={0.35} />
      </Float>

      {/* Forest green glass slab — sculptural */}
      <Float speed={reduce ? 0 : 0.8} rotationIntensity={reduce ? 0 : 0.2} floatIntensity={reduce ? 0 : 0.5} position={[1.1, 0.3, -0.3]}>
        <GlassSlab position={[0, 0, 0]} args={[0.1, 1.6, 1.1]} rotation={[0, 0.3, 0.04]} />
      </Float>

      {/* Ivory stone slab */}
      <Float speed={reduce ? 0 : 1.0} rotationIntensity={reduce ? 0 : 0.12} floatIntensity={reduce ? 0 : 0.35} position={[-1.0, -0.2, 0.2]}>
        <Monolith position={[0, 0, 0]} args={[0.12, 1.3, 0.9]} color="#EFE9DD" metalness={0.05} roughness={0.7} rotation={[0, -0.2, 0.02]} />
      </Float>

      {/* Brass ring — floating */}
      <Float speed={reduce ? 0 : 1.5} rotationIntensity={reduce ? 0 : 0.3} floatIntensity={reduce ? 0 : 0.6} position={[0.3, 1.4, 0.4]}>
        <BrassRing position={[0, 0, 0]} rotation={[0.6, 0.3, 0]} />
      </Float>

      {/* Brass plate — base accent */}
      <Float speed={reduce ? 0 : 0.9} rotationIntensity={reduce ? 0 : 0.1} floatIntensity={reduce ? 0 : 0.3} position={[-0.4, -1.2, 0.5]}>
        <BrassPlate position={[0, 0, 0]} rotation={[0.3, 0, 0]} />
      </Float>

      {/* Stone sphere */}
      <Float speed={reduce ? 0 : 1.1} rotationIntensity={reduce ? 0 : 0.15} floatIntensity={reduce ? 0 : 0.5} position={[1.0, -0.9, 0.3]}>
        <StoneSphere position={[0, 0, 0]} />
      </Float>

      {/* Small brass accent */}
      <Float speed={reduce ? 0 : 1.3} rotationIntensity={reduce ? 0 : 0.2} floatIntensity={reduce ? 0 : 0.4} position={[-0.8, 1.0, 0.6]}>
        <BrassPlate position={[0, 0, 0]} rotation={[0.4, 0.5, 0]} />
      </Float>
    </group>
  );
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.4} />
      {/* Cinematic key light */}
      <spotLight
        position={[5, 8, 5]}
        angle={0.35}
        penumbra={1}
        intensity={2.5}
        color="#F6F2EA"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      {/* Warm brass fill */}
      <pointLight position={[-4, 2, -2]} intensity={0.8} color="#A88A57" />
      {/* Forest rim light */}
      <pointLight position={[3, -2, -4]} intensity={0.5} color="#3D5142" />
    </>
  );
}

export function Cinematic3DScene({ className }: { className?: string }) {
  return (
    <div className={className}>
      <Canvas
        shadows
        dpr={[1, 1.8]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        camera={{ position: [0, 0.5, 6], fov: 38 }}
      >
        <AdaptiveDpr pixelated />
        <Suspense fallback={null}>
          <SceneLights />
          <Sculpture />
          <ContactShadows
            position={[0, -2.2, 0]}
            opacity={0.35}
            scale={10}
            blur={2.5}
            far={4}
            color="#1C1B19"
          />
          <Environment preset="studio" />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}
