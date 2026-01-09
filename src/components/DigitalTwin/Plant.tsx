import React, { memo } from 'react';
import type { PlantType, PlotStatus } from './types';

export const PlantModel = memo(({ type, growth, status, position }: { type: PlantType, growth: number, status?: PlotStatus, position: [number, number, number] }) => {
  const scale = 0.2 + (growth / 100) * 0.8; // 0.2 to 1.0
  
  // Color variation based on type
  let leafColor = type === 'longjing' ? '#76ff03' : type === 'tieguanyin' ? '#00e676' : '#b2ff59';
  
  if (status === 'dead') {
    leafColor = '#8D6E63'; // Withered brown
  }
  
  return (
    <group position={position}>
      {/* Stem */}
      <mesh position={[0, scale * 0.5, 0]} scale={[1, scale, 1]}>
        <cylinderGeometry args={[0.05, 0.08, 1, 6]} />
        <meshStandardMaterial color={status === 'dead' ? '#5D4037' : "#5D4037"} />
      </mesh>
      
      {/* Leaves - simplified as cones/spheres */}
      <mesh position={[0, scale * 0.8, 0]} scale={[scale, scale, scale]}>
        <dodecahedronGeometry args={[0.5]} />
        <meshStandardMaterial color={leafColor} />
      </mesh>
      
      {/* Mature indicator */}
      {growth >= 100 && status !== 'dead' && (
        <mesh position={[0, scale * 1.2, 0]}>
          <octahedronGeometry args={[0.2]} />
          <meshStandardMaterial color="#FFFF00" emissive="#FFD700" emissiveIntensity={0.5} />
        </mesh>
      )}
    </group>
  );
});
