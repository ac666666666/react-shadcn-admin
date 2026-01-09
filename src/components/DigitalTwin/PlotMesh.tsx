import React, { useState, useRef, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useCursor, Html } from '@react-three/drei';
import * as THREE from 'three';
import { message } from 'antd';
import type { PlotData, ToolType } from './types';
import { PlanterBox, WaterCanModel, ShovelModel, SeedBagModel } from './Models';
import { PlantModel } from './Plant';

export const PlotMesh = memo(({ 
  data, 
  onInteract, 
  selectedTool 
}: { 
  data: PlotData, 
  onInteract: (id: number) => void, 
  selectedTool: ToolType
}) => {
  const [hovered, setHovered] = useState(false);
  const [animating, setAnimating] = useState(false);
  const animationTime = useRef(0);
  const toolRef = useRef<THREE.Group>(null);
  
  useCursor(hovered && !!selectedTool);

  // Soil color changes with water level
  // Dry: #795548, Wet: #3E2723
  const soilColor = new THREE.Color('#3E2723').lerp(new THREE.Color('#5D4037'), 1 - data.water / 100);

  // Animation Loop
  useFrame((_state, delta) => {
    if (animating && toolRef.current) {
      animationTime.current += delta;
      const t = animationTime.current;

      if (selectedTool === 'water') {
        // Tilt animation
        if (t < 0.5) {
           // Tilt down
           toolRef.current.rotation.z = THREE.MathUtils.lerp(0, -Math.PI/3, t * 2);
           toolRef.current.position.y = THREE.MathUtils.lerp(1.2, 1.0, t * 2);
           toolRef.current.position.x = THREE.MathUtils.lerp(0, 0.5, t * 2);
        } else if (t < 1.5) {
           // Pouring (Hold)
           toolRef.current.rotation.z = -Math.PI/3 + Math.sin(t * 20) * 0.05; // Shake
        } else if (t < 2.0) {
           // Return
           const returnT = (t - 1.5) * 2;
           toolRef.current.rotation.z = THREE.MathUtils.lerp(-Math.PI/3, 0, returnT);
           toolRef.current.position.y = THREE.MathUtils.lerp(1.0, 1.2, returnT);
           toolRef.current.position.x = THREE.MathUtils.lerp(0.5, 0, returnT);
        } else {
           setAnimating(false);
           onInteract(data.id);
        }
      } 
      else if (selectedTool === 'harvest') {
        // Dig animation
        if (t < 0.5) {
           // Dig down
           toolRef.current.position.y = THREE.MathUtils.lerp(1.2, 0.5, t * 2);
           toolRef.current.rotation.x = THREE.MathUtils.lerp(Math.PI/4, Math.PI/2, t * 2);
        } else if (t < 1.0) {
           // Lift up
           const liftT = (t - 0.5) * 2;
           toolRef.current.position.y = THREE.MathUtils.lerp(0.5, 1.5, liftT);
           toolRef.current.rotation.x = THREE.MathUtils.lerp(Math.PI/2, 0, liftT);
        } else {
           setAnimating(false);
           onInteract(data.id);
        }
      }
      else if (selectedTool?.startsWith('seed')) {
         // Plant animation (Shake bag)
         if (t < 1.0) {
            toolRef.current.rotation.z = Math.sin(t * 15) * 0.2;
            toolRef.current.position.y = 1.2 + Math.sin(t * 10) * 0.1;
         } else {
            setAnimating(false);
            onInteract(data.id);
         }
      }
    }
  });

  const handleClick = (e: any) => {
    e.stopPropagation();
    if (!selectedTool) {
      message.info('请先选择一个工具');
      return;
    }
    if (animating) return;

    // Start animation
    setAnimating(true);
    animationTime.current = 0;
  };

  const handlePointerOver = (e: any) => {
    e.stopPropagation();
    setHovered(true);
  };

  const handlePointerOut = (_e: any) => {
    setHovered(false);
  };

  return (
    <group position={data.position}>
      <PlanterBox size={1.8} />

      {/* Soil Surface */}
      <mesh 
        position={[0, 0.15, 0]} 
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        receiveShadow
      >
        <boxGeometry args={[1.8, 0.3, 1.8]} />
        <meshStandardMaterial 
          color={hovered ? '#4E342E' : soilColor} 
          roughness={1} 
        />
      </mesh>

      {/* Dirt Particles (Clumps) */}
      <group position={[0, 0.3, 0]}>
         <mesh position={[0.5, 0, 0.5]} rotation={[Math.random(), Math.random(), Math.random()]}>
            <dodecahedronGeometry args={[0.08]} />
            <meshStandardMaterial color="#3E2723" />
         </mesh>
         <mesh position={[-0.4, 0, -0.6]} rotation={[Math.random(), Math.random(), Math.random()]}>
            <dodecahedronGeometry args={[0.06]} />
            <meshStandardMaterial color="#4E342E" />
         </mesh>
         <mesh position={[0.2, 0, -0.3]} rotation={[Math.random(), Math.random(), Math.random()]}>
            <dodecahedronGeometry args={[0.07]} />
            <meshStandardMaterial color="#3E2723" />
         </mesh>
         <mesh position={[-0.6, 0, 0.4]} rotation={[Math.random(), Math.random(), Math.random()]}>
            <dodecahedronGeometry args={[0.05]} />
            <meshStandardMaterial color="#3E2723" />
         </mesh>
      </group>

      {/* Grid Lines (Subtle) */}
      <mesh position={[0, 0.31, 0]} rotation={[-Math.PI/2, 0, 0]}>
         <planeGeometry args={[1.7, 1.7]} />
         <meshBasicMaterial color="#000" wireframe opacity={0.05} transparent />
      </mesh>

      {/* Plant */}
      {data.status !== 'empty' && data.plantType && (
        <PlantModel type={data.plantType} growth={data.growth} status={data.status} position={[0, 0.3, 0]} />
      )}
      
      {/* Harvest Indicator (Floating UI) */}
      {data.status === 'mature' && (
         <Html position={[0, 1.5, 0]} center distanceFactor={8} style={{ pointerEvents: 'none' }}>
            <div style={{ 
               animation: 'float 1.5s ease-in-out infinite',
               background: 'rgba(0, 0, 0, 0.6)',
               padding: '4px 8px',
               borderRadius: '12px',
               border: '1px solid #76ff03',
               display: 'flex',
               flexDirection: 'column',
               alignItems: 'center',
               gap: '2px'
            }}>
               <span style={{ fontSize: '20px' }}>🍵</span>
               <span style={{ color: '#76ff03', fontSize: '10px', fontWeight: 'bold', whiteSpace: 'nowrap' }}>可采摘</span>
               <style>{`
                  @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-5px); }
                    100% { transform: translateY(0px); }
                  }
               `}</style>
            </div>
         </Html>
      )}

      {/* Status Bar (Water & Growth & Health) - Only visible on hover or close up */}
      <Html position={[0, 1.8, 0]} distanceFactor={10} style={{ opacity: 0.8, pointerEvents: 'none' }}>
        {data.status !== 'empty' && (
          <div style={{ background: 'rgba(0,0,0,0.6)', padding: '4px', borderRadius: '4px', width: '80px', textAlign: 'center' }}>
            {/* Health */}
            <div style={{ width: '100%', height: '4px', background: '#333', marginBottom: '2px', display: 'flex', alignItems: 'center' }}>
              <div style={{ width: `${data.health}%`, height: '100%', background: '#ff1744' }} />
            </div>
            {/* Growth */}
            <div style={{ width: '100%', height: '4px', background: '#333', marginBottom: '2px' }}>
              <div style={{ width: `${data.growth}%`, height: '100%', background: '#76ff03' }} />
            </div>
            {/* Water */}
            <div style={{ width: '100%', height: '4px', background: '#333' }}>
              <div style={{ width: `${data.water}%`, height: '100%', background: '#00b0ff' }} />
            </div>
          </div>
        )}
      </Html>

      {/* Tool Animation / Preview */}
      {(hovered || animating) && selectedTool && (
        <group position={[0, 1.2, 0]} ref={toolRef}>
          {selectedTool === 'water' && (
             <group>
                <WaterCanModel position={[0, 0, 0]} rotation={[0, 0, -Math.PI/4]} />
                {/* Water Particles */}
                {animating && animationTime.current > 0.5 && animationTime.current < 1.5 && (
                  <group position={[0.6, 0.5, 0]}>
                    {Array.from({ length: 5 }).map((_, i) => (
                       <mesh key={i} position={[
                         (Math.random() - 0.5) * 0.2, 
                         -Math.random() * 1.5, 
                         (Math.random() - 0.5) * 0.2
                       ]}>
                         <sphereGeometry args={[0.05]} />
                         <meshBasicMaterial color="#00B0FF" />
                       </mesh>
                    ))}
                  </group>
                )}
             </group>
          )}
          {selectedTool === 'harvest' && <ShovelModel position={[0, 0, 0]} rotation={[0, 0, Math.PI/4]} />}
          {selectedTool.startsWith('seed') && <SeedBagModel color="#8BC34A" position={[0, 0, 0]} />}
        </group>
      )}
    </group>
  );
});
