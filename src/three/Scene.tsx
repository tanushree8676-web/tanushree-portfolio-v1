"use client";

import { Canvas } from "@react-three/fiber";
import { Particles } from "./Particles";
import { Float, Sphere, MeshDistortMaterial } from "@react-three/drei";
import { Suspense } from "react";

export default function Scene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]} // Optimize for mobile vs desktop retina
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} color="#8B5CF6" />
          <directionalLight position={[-10, -10, -5]} intensity={1} color="#06B6D4" />
          
          <Particles />

          <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <Sphere args={[1, 64, 64]} position={[2, 0, -2]} scale={0.5}>
              <MeshDistortMaterial
                color="#A855F7"
                attach="material"
                distort={0.4}
                speed={2}
                roughness={0.2}
                metalness={0.8}
              />
            </Sphere>
          </Float>

          <Float speed={1.5} rotationIntensity={2} floatIntensity={1}>
            <Sphere args={[1, 64, 64]} position={[-2, 1, -3]} scale={0.8}>
              <MeshDistortMaterial
                color="#06B6D4"
                attach="material"
                distort={0.5}
                speed={3}
                roughness={0.1}
                metalness={1}
              />
            </Sphere>
          </Float>

          {/* Optional: Orbit controls for development, mostly pointer-events-none makes it un-interactable anyway unless changed */}
          {/* <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} /> */}
        </Suspense>
      </Canvas>
      {/* Depth Fog Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-base-900/50 to-base-900 z-10"></div>
    </div>
  );
}
