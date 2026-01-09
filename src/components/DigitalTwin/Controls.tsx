import React, { useRef, useEffect, memo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export const RTSControls = memo(() => {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);
  const moveSpeed = 15;
  const keys = useRef({ w: false, a: false, s: false, d: false });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch(e.key.toLowerCase()) {
        case 'w': keys.current.w = true; break;
        case 'a': keys.current.a = true; break;
        case 's': keys.current.s = true; break;
        case 'd': keys.current.d = true; break;
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      switch(e.key.toLowerCase()) {
        case 'w': keys.current.w = false; break;
        case 'a': keys.current.a = false; break;
        case 's': keys.current.s = false; break;
        case 'd': keys.current.d = false; break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useFrame((_state, delta) => {
    if (!controlsRef.current) return;
    
    const forwardMove = (keys.current.w ? 1 : 0) - (keys.current.s ? 1 : 0);
    const rightMove = (keys.current.d ? 1 : 0) - (keys.current.a ? 1 : 0);
    
    if (forwardMove !== 0 || rightMove !== 0) {
      // Get camera direction (ignoring Y to keep movement on ground plane)
      const direction = new THREE.Vector3();
      camera.getWorldDirection(direction);
      direction.y = 0;
      direction.normalize();

      // Get right vector
      const right = new THREE.Vector3();
      right.crossVectors(direction, camera.up).normalize(); // Correct cross product for right vector

      // Calculate movement vector
      const moveVector = new THREE.Vector3();
      moveVector.addScaledVector(direction, forwardMove);
      moveVector.addScaledVector(right, rightMove);
      moveVector.normalize().multiplyScalar(moveSpeed * delta);
      
      camera.position.add(moveVector);
      controlsRef.current.target.add(moveVector);
    }
  });

  return (
    <OrbitControls 
      ref={controlsRef}
      enableDamping 
      dampingFactor={0.1}
      maxPolarAngle={Math.PI / 2 - 0.1} // Prevent going below ground
      minDistance={5}
      maxDistance={30}
    />
  );
});
