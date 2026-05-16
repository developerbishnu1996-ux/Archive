"use client";

import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import { ReactNode } from "react";

interface SceneProps {
  children: ReactNode;
  className?: string;
}

export default function Scene({ children, className = "" }: SceneProps) {
  return (
    <div className={`w-full h-full absolute inset-0 z-0 pointer-events-none ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#00f3ff" />
        <pointLight position={[10, -10, -5]} intensity={0.5} color="#b026ff" />
        
        {children}
        
        <Preload all />
      </Canvas>
    </div>
  );
}
