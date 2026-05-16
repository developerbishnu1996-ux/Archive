"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Float, Html } from "@react-three/drei";
import * as THREE from "three";

interface SkillIconProps {
  position: [number, number, number];
  name: string;
  color: string;
}

function SkillIcon({ position, name, color }: SkillIconProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.5;
      
      // Animate scale on hover
      const targetScale = hovered ? 1.2 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <group position={position}>
        <mesh
          ref={meshRef}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <icosahedronGeometry args={[0.6, 1]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 0.8 : 0.2}
            wireframe={true}
          />
        </mesh>
        
        {hovered && (
          <Html position={[0, -1, 0]} center zIndexRange={[100, 0]}>
            <div className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full border border-white/10 text-white text-sm font-semibold whitespace-nowrap text-glow">
              {name}
            </div>
          </Html>
        )}
      </group>
    </Float>
  );
}

export default function SkillIcons() {
  const skills = [
    { name: "Node.js", color: "#339933", position: [-3, 1, 0] as [number, number, number] },
    { name: "Express", color: "#ffffff", position: [-1.5, 2.5, 0] as [number, number, number] },
    { name: "MongoDB", color: "#47a248", position: [0, 3, 0] as [number, number, number] },
    { name: "SQL", color: "#00758F", position: [1.5, 2.5, 0] as [number, number, number] },
    { name: "Socket.IO", color: "#ffffff", position: [3, 1, 0] as [number, number, number] },
    { name: "Redis", color: "#d82c20", position: [-2, -1.5, 0] as [number, number, number] },
    { name: "Ethers.js", color: "#293ce5", position: [0, -2, 0] as [number, number, number] },
    { name: "React", color: "#61dafb", position: [2, -1.5, 0] as [number, number, number] },
  ];

  return (
    <group position={[0, 0, -2]}>
      {skills.map((skill, index) => (
        <SkillIcon key={index} {...skill} />
      ))}
    </group>
  );
}
