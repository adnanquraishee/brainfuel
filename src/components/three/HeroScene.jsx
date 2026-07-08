"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

const LIME = "#D4FF00";

function CoreOrb() {
  const groupRef = useRef();
  const wireRef = useRef();

  useFrame((state, delta) => {
    const { pointer } = state;
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, pointer.x * 0.55, 2.2, delta);
      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, -pointer.y * 0.4, 2.2, delta);
    }
    if (wireRef.current) {
      wireRef.current.rotation.y += delta * 0.12;
      wireRef.current.rotation.z += delta * 0.045;
    }
  });

  return (
    <group ref={groupRef} position={[2.1, 0.15, -0.6]}>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={1.1}>
        {/* inner dark metallic core with a faint lime rim */}
        <mesh scale={0.95}>
          <icosahedronGeometry args={[1, 24]} />
          <MeshDistortMaterial
            color="#0d0f04"
            emissive={LIME}
            emissiveIntensity={0.045}
            roughness={0.32}
            metalness={0.9}
            distort={0.34}
            speed={1.5}
          />
        </mesh>
        {/* outer wireframe shells */}
        <mesh ref={wireRef} scale={1.5}>
          <icosahedronGeometry args={[1, 2]} />
          <meshBasicMaterial color={LIME} wireframe transparent opacity={0.2} />
        </mesh>
        <mesh scale={2.1} rotation={[0.4, 0.2, 0]}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color={LIME} wireframe transparent opacity={0.06} />
        </mesh>
      </Float>
    </group>
  );
}

function ParticleField({ count = 900 }) {
  const pointsRef = useRef();

  const positions = useMemo(() => {
    // deterministic mulberry32 PRNG keeps this pure for the React Compiler
    let seed = 0x9dbf00;
    const random = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 3.4 + random() * 6.5;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      array[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      array[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
      array[i * 3 + 2] = radius * Math.cos(phi) - 2;
    }
    return array;
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={LIME} size={0.02} sizeAttenuation transparent opacity={0.45} depthWrite={false} />
    </points>
  );
}

export default function HeroScene({ className = "" }) {
  return (
    <div className={className} aria-hidden>
      <Canvas
        dpr={[1, 1.8]}
        camera={{ position: [0, 0, 5.4], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.25} />
        <directionalLight position={[4, 5, 6]} intensity={0.9} color="#ffffff" />
        <pointLight position={[-5, -3, -4]} intensity={1.1} color={LIME} />
        <CoreOrb />
        <ParticleField />
        <fog attach="fog" args={["#050505", 7, 15]} />
      </Canvas>
    </div>
  );
}
