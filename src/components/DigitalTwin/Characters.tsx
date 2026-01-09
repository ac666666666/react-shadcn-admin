import React, { useRef, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const FarmerModel = memo(({ position, rotation }: { position: [number, number, number], rotation?: [number, number, number] }) => (
  <group position={position} rotation={rotation || [0, 0, 0]} scale={0.8}>
    {/* Hat */}
    <mesh position={[0, 1.9, 0]}>
      <coneGeometry args={[0.6, 0.3, 16]} />
      <meshStandardMaterial color="#E6C55C" /> {/* Straw color */}
    </mesh>
    {/* Head */}
    <mesh position={[0, 1.6, 0]}>
      <sphereGeometry args={[0.25, 16, 16]} />
      <meshStandardMaterial color="#FFCCBC" /> {/* Skin color */}
    </mesh>
    {/* Body */}
    <mesh position={[0, 1.0, 0]}>
      <cylinderGeometry args={[0.25, 0.3, 0.9, 8]} />
      <meshStandardMaterial color="#1976D2" /> {/* Blue shirt */}
    </mesh>
    {/* Arms */}
    <mesh position={[0.35, 1.1, 0]} rotation={[0, 0, -0.2]}>
      <cylinderGeometry args={[0.08, 0.08, 0.7, 8]} />
      <meshStandardMaterial color="#FFCCBC" />
    </mesh>
    <mesh position={[-0.35, 1.1, 0]} rotation={[0, 0, 0.2]}>
      <cylinderGeometry args={[0.08, 0.08, 0.7, 8]} />
      <meshStandardMaterial color="#FFCCBC" />
    </mesh>
    {/* Legs */}
    <mesh position={[0.15, 0.3, 0]}>
      <cylinderGeometry args={[0.1, 0.1, 0.6, 8]} />
      <meshStandardMaterial color="#424242" /> {/* Dark pants */}
    </mesh>
    <mesh position={[-0.15, 0.3, 0]}>
      <cylinderGeometry args={[0.1, 0.1, 0.6, 8]} />
      <meshStandardMaterial color="#424242" />
    </mesh>
  </group>
));

export const WalkingFarmer = memo(({ initialPosition }: { initialPosition: [number, number, number] }) => {
  const groupRef = useRef<THREE.Group>(null);
  const targetRef = useRef<THREE.Vector3>(new THREE.Vector3(...initialPosition));
  const speed = 2; // Units per second
  const idleTime = useRef(0);
  const isMoving = useRef(false);

  // Random point generator within fence boundaries
  const getRandomTarget = () => {
    const x = (Math.random() - 0.5) * 36; // -18 to 18
    const z = (Math.random() - 0.5) * 24; // -12 to 12
    return new THREE.Vector3(x, 0, z);
  };

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    if (isMoving.current) {
      // Move towards target
      const currentPos = groupRef.current.position;
      const direction = new THREE.Vector3().subVectors(targetRef.current, currentPos);
      const distance = direction.length();

      if (distance < 0.1) {
        // Reached target
        isMoving.current = false;
        idleTime.current = Math.random() * 2 + 1; // Idle for 1-3 seconds
      } else {
        direction.normalize();
        
        // Update position
        const moveAmount = speed * delta;
        groupRef.current.position.add(direction.multiplyScalar(moveAmount));
        
        // Rotate towards target
        const targetRotation = Math.atan2(direction.x, direction.z);
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotation, delta * 10);
        
        // Walking animation (bobbing)
        groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 10) * 0.1;
      }
    } else {
      // Idle logic
      if (idleTime.current > 0) {
        idleTime.current -= delta;
      } else {
        // Pick new target
        targetRef.current = getRandomTarget();
        isMoving.current = true;
      }
    }
  });

  return (
    <group ref={groupRef} position={initialPosition} scale={0.8}>
       <FarmerModel position={[0, 0, 0]} />
    </group>
  );
});
