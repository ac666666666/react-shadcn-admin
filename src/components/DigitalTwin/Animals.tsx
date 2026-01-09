import React, { useRef, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const ChickenModel = memo(({ position, rotation }: { position: [number, number, number], rotation?: [number, number, number] }) => (
  <group position={position} rotation={rotation || [0, 0, 0]} scale={0.3}>
    {/* Body */}
    <mesh position={[0, 0.5, 0]}>
      <sphereGeometry args={[0.5, 16, 16]} />
      <meshStandardMaterial color="#FFF" />
    </mesh>
    {/* Head */}
    <mesh position={[0.4, 0.8, 0]}>
      <sphereGeometry args={[0.25, 16, 16]} />
      <meshStandardMaterial color="#FFF" />
    </mesh>
    {/* Beak */}
    <mesh position={[0.6, 0.8, 0]} rotation={[0, 0, -Math.PI/2]}>
      <coneGeometry args={[0.05, 0.1, 8]} />
      <meshStandardMaterial color="#FFC107" />
    </mesh>
    {/* Comb */}
    <mesh position={[0.4, 1.05, 0]}>
      <boxGeometry args={[0.1, 0.15, 0.05]} />
      <meshStandardMaterial color="#F44336" />
    </mesh>
    {/* Legs */}
    <mesh position={[0.1, 0.1, 0.1]}>
      <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
      <meshStandardMaterial color="#FFC107" />
    </mesh>
    <mesh position={[0.1, 0.1, -0.1]}>
      <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
      <meshStandardMaterial color="#FFC107" />
    </mesh>
  </group>
));

export const CowModel = memo(({ position, rotation }: { position: [number, number, number], rotation?: [number, number, number] }) => (
  <group position={position} rotation={rotation || [0, 0, 0]} scale={0.6}>
    {/* Body */}
    <mesh position={[0, 1, 0]}>
      <boxGeometry args={[1.5, 1, 0.8]} />
      <meshStandardMaterial color="#FFF" />
    </mesh>
    {/* Spots */}
    <mesh position={[0.2, 1, 0.41]}>
      <circleGeometry args={[0.2, 16]} />
      <meshStandardMaterial color="#000" />
    </mesh>
    <mesh position={[-0.3, 1.1, -0.41]} rotation={[0, Math.PI, 0]}>
      <circleGeometry args={[0.25, 16]} />
      <meshStandardMaterial color="#000" />
    </mesh>
    {/* Head */}
    <mesh position={[0.9, 1.5, 0]}>
      <boxGeometry args={[0.6, 0.6, 0.5]} />
      <meshStandardMaterial color="#FFF" />
    </mesh>
    {/* Nose */}
    <mesh position={[1.2, 1.4, 0]}>
      <boxGeometry args={[0.1, 0.3, 0.4]} />
      <meshStandardMaterial color="#FFAB91" />
    </mesh>
    {/* Legs */}
    {[-0.5, 0.5].map(x => [-0.25, 0.25].map(z => (
      <mesh key={`${x}-${z}`} position={[x, 0.25, z]}>
        <cylinderGeometry args={[0.1, 0.1, 0.5, 8]} />
        <meshStandardMaterial color="#FFF" />
      </mesh>
    )))}
  </group>
));

export const WalkingAnimal = memo(({ type, initialPosition }: { type: 'chicken' | 'cow', initialPosition: [number, number, number] }) => {
  const groupRef = useRef<THREE.Group>(null);
  const targetRef = useRef<THREE.Vector3>(new THREE.Vector3(...initialPosition));
  const speed = type === 'chicken' ? 3 : 1; // Chickens are faster
  const idleTime = useRef(0);
  const isMoving = useRef(false);

  // Random point generator
  const getRandomTarget = () => {
    // Animals roam freely in a larger area
    const x = (Math.random() - 0.5) * 40; 
    const z = (Math.random() - 0.5) * 30; 
    return new THREE.Vector3(x, 0, z);
  };

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    if (isMoving.current) {
      const currentPos = groupRef.current.position;
      const direction = new THREE.Vector3().subVectors(targetRef.current, currentPos);
      const distance = direction.length();

      if (distance < 0.2) {
        isMoving.current = false;
        idleTime.current = Math.random() * 4 + 2; // Idle for 2-6 seconds
      } else {
        direction.normalize();
        
        // Update position
        const moveAmount = speed * delta;
        groupRef.current.position.add(direction.multiplyScalar(moveAmount));
        
        // Rotate towards target
        const targetRotation = Math.atan2(direction.x, direction.z) + Math.PI/2; // Adjust for model orientation
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotation, delta * 5);
        
        // Hop animation for chicken
        if (type === 'chicken') {
            groupRef.current.position.y = Math.abs(Math.sin(state.clock.elapsedTime * 15)) * 0.1;
        } else {
            // Sway for cow
             groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 4) * 0.05;
        }
      }
    } else {
      if (idleTime.current > 0) {
        idleTime.current -= delta;
        // Random peck/graze
        if (Math.random() < 0.02) {
             groupRef.current.rotation.x = Math.PI / 8; // Head down
             setTimeout(() => { if(groupRef.current) groupRef.current.rotation.x = 0; }, 500);
        }
      } else {
        targetRef.current = getRandomTarget();
        isMoving.current = true;
      }
    }
  });

  return (
    <group ref={groupRef} position={initialPosition}>
       {type === 'chicken' ? <ChickenModel position={[0,0,0]} /> : <CowModel position={[0,0,0]} />}
    </group>
  );
});
