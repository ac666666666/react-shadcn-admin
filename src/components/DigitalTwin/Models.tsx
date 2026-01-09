import React, { memo } from 'react';

export const PlanterBox = memo(({ size }: { size: number }) => {
  const woodColor = "#8D6E63"; // 木纹色
  const darkWood = "#5D4037"; // 深色木纹
  const thickness = 0.15;
  const height = 0.4;
  const offset = size / 2 + thickness / 2;

  return (
    <group position={[0, -0.1, 0]}>
        {/* Four sides */}
        <mesh position={[0, height/2, -offset]} receiveShadow castShadow>
            <boxGeometry args={[size + thickness * 2, height, thickness]} />
            <meshStandardMaterial color={woodColor} roughness={1} />
        </mesh>
        <mesh position={[0, height/2, offset]} receiveShadow castShadow>
            <boxGeometry args={[size + thickness * 2, height, thickness]} />
            <meshStandardMaterial color={woodColor} roughness={1} />
        </mesh>
        <mesh position={[offset, height/2, 0]} rotation={[0, Math.PI/2, 0]} receiveShadow castShadow>
            <boxGeometry args={[size, height, thickness]} />
            <meshStandardMaterial color={woodColor} roughness={1} />
        </mesh>
        <mesh position={[-offset, height/2, 0]} rotation={[0, Math.PI/2, 0]} receiveShadow castShadow>
            <boxGeometry args={[size, height, thickness]} />
            <meshStandardMaterial color={woodColor} roughness={1} />
        </mesh>
        
        {/* Corner posts for detail */}
        {[-1, 1].map(x => [-1, 1].map(z => (
            <mesh key={`${x}-${z}`} position={[x * (size/2 + thickness/2), height/2, z * (size/2 + thickness/2)]} castShadow>
                <boxGeometry args={[thickness * 1.2, height * 1.1, thickness * 1.2]} />
                <meshStandardMaterial color={darkWood} />
            </mesh>
        )))}
    </group>
  );
});

export const WaterCanModel = memo(({ position, rotation }: { position: [number, number, number], rotation?: [number, number, number] }) => (
  <group position={position} rotation={rotation || [0, 0, 0]} scale={0.5}>
    {/* Body */}
    <mesh position={[0, 0.4, 0]}>
      <cylinderGeometry args={[0.4, 0.4, 0.8, 16]} />
      <meshStandardMaterial color="#4CAF50" roughness={0.3} metalness={0.5} />
    </mesh>
    {/* Spout */}
    <mesh position={[0.4, 0.6, 0]} rotation={[0, 0, -Math.PI / 4]}>
      <cylinderGeometry args={[0.05, 0.1, 0.6, 8]} />
      <meshStandardMaterial color="#81C784" />
    </mesh>
    {/* Handle */}
    <mesh position={[-0.3, 0.4, 0]} rotation={[0, 0, 0]}>
      <torusGeometry args={[0.3, 0.05, 8, 20, Math.PI]} />
      <meshStandardMaterial color="#2E7D32" />
    </mesh>
  </group>
));

export const ShovelModel = memo(({ position, rotation }: { position: [number, number, number], rotation?: [number, number, number] }) => (
  <group position={position} rotation={rotation || [0, 0, 0]} scale={0.5}>
    {/* Handle */}
    <mesh position={[0, 0.5, 0]}>
      <cylinderGeometry args={[0.05, 0.05, 1, 8]} />
      <meshStandardMaterial color="#8D6E63" />
    </mesh>
    {/* Blade */}
    <mesh position={[0, 0, 0]}>
      <boxGeometry args={[0.3, 0.4, 0.05]} />
      <meshStandardMaterial color="#B0BEC5" metalness={0.8} roughness={0.2} />
    </mesh>
  </group>
));

export const SeedBagModel = memo(({ color, position }: { color: string, position: [number, number, number] }) => (
  <group position={position} scale={0.4}>
    <mesh position={[0, 0.3, 0]}>
      <boxGeometry args={[0.6, 0.8, 0.2]} />
      <meshStandardMaterial color={color} />
    </mesh>
    <mesh position={[0, 0.6, 0]}>
      <cylinderGeometry args={[0.2, 0.3, 0.2, 8]} />
      <meshStandardMaterial color="#E0E0E0" />
    </mesh>
  </group>
));

export const Tree = memo(({ position }: { position: [number, number, number] }) => (
  <group position={position} scale={0.8}>
    <mesh position={[0, 1, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.2, 0.4, 2, 8]} />
      <meshStandardMaterial color="#795548" />
    </mesh>
    <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
      <dodecahedronGeometry args={[1.5]} />
      <meshStandardMaterial color="#2E7D32" />
    </mesh>
    <mesh position={[0, 3.5, 0]} castShadow receiveShadow>
      <dodecahedronGeometry args={[1.0]} />
      <meshStandardMaterial color="#388E3C" />
    </mesh>
  </group>
));

export const House = memo(({ position, rotation }: { position: [number, number, number], rotation?: [number, number, number] }) => (
  <group position={position} rotation={rotation || [0, 0, 0]} scale={1.5}>
    {/* Base */}
    <mesh position={[0, 1, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.5, 2, 2.5]} />
      <meshStandardMaterial color="#EFEBE9" />
    </mesh>
    {/* Roof */}
    <mesh position={[0, 2.5, 0]} rotation={[0, Math.PI/4, 0]} castShadow receiveShadow>
      <coneGeometry args={[2.8, 1.5, 4]} />
      <meshStandardMaterial color="#5D4037" />
    </mesh>
    {/* Door */}
    <mesh position={[0, 0.75, 1.26]}>
      <boxGeometry args={[0.8, 1.5, 0.1]} />
      <meshStandardMaterial color="#4E342E" />
    </mesh>
    {/* Window */}
    <mesh position={[0.8, 1.2, 1.26]}>
      <boxGeometry args={[0.6, 0.6, 0.1]} />
      <meshStandardMaterial color="#81D4FA" emissive="#0277BD" emissiveIntensity={0.2} />
    </mesh>
    <mesh position={[-0.8, 1.2, 1.26]}>
      <boxGeometry args={[0.6, 0.6, 0.1]} />
      <meshStandardMaterial color="#81D4FA" emissive="#0277BD" emissiveIntensity={0.2} />
    </mesh>
  </group>
));

export const Road = memo(({ position, rotation, length, width }: { position: [number, number, number], rotation?: [number, number, number], length: number, width: number }) => (
  <mesh position={position} rotation={rotation || [-Math.PI/2, 0, 0]} receiveShadow>
    <planeGeometry args={[width, length]} />
    <meshStandardMaterial color="#BCAAA4" />
  </mesh>
));

export const Fence = memo(() => {
  // Simple fence perimeter
  const length = 40;
  const width = 28;
  
  return (
    <group position={[0, 0, 0]}>
      {/* North */}
      <mesh position={[0, 0.5, -width/2]} receiveShadow castShadow>
        <boxGeometry args={[length, 1, 0.2]} />
        <meshStandardMaterial color="#8D6E63" />
      </mesh>
       {/* South */}
      <mesh position={[0, 0.5, width/2]} receiveShadow castShadow>
        <boxGeometry args={[length, 1, 0.2]} />
        <meshStandardMaterial color="#8D6E63" />
      </mesh>
      {/* East */}
      <mesh position={[length/2, 0.5, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.2, 1, width]} />
        <meshStandardMaterial color="#8D6E63" />
      </mesh>
      {/* West */}
      <mesh position={[-length/2, 0.5, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.2, 1, width]} />
        <meshStandardMaterial color="#8D6E63" />
      </mesh>
    </group>
  );
});
