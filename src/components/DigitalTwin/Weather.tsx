import React, { useRef, useMemo, useEffect, memo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { WeatherType } from './types';

export const WeatherParticles = memo(({ weather }: { weather: WeatherType }) => {
  const rainCount = 1500;
  const positions = useMemo(() => {
    const pos = new Float32Array(rainCount * 3);
    for(let i=0; i<rainCount; i++) {
      pos[i*3] = (Math.random() - 0.5) * 60;
      pos[i*3+1] = Math.random() * 40;
      pos[i*3+2] = (Math.random() - 0.5) * 60;
    }
    return pos;
  }, []);
  
  const rainRef = useRef<THREE.Points>(null);

  useFrame((_, delta) => {
    if (!rainRef.current || (weather !== 'rain' && weather !== 'thunder')) return;
    const positions = rainRef.current.geometry.attributes.position.array as Float32Array;
    const speed = weather === 'thunder' ? 25 : 15;
    for(let i=0; i<rainCount; i++) {
      positions[i*3+1] -= speed * delta;
      if (positions[i*3+1] < 0) {
        positions[i*3+1] = 40;
      }
    }
    rainRef.current.geometry.attributes.position.needsUpdate = true;
  });

  if (weather !== 'rain' && weather !== 'thunder') return null;

  return (
    <points ref={rainRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#aaddff" size={0.15} transparent opacity={0.6} />
    </points>
  );
});

export const ThunderEffect = memo(({ weather }: { weather: WeatherType }) => {
  const { scene } = useThree();
  const timeoutRef = useRef<any>(null);

  useEffect(() => {
    if (weather !== 'thunder') return;
    
    const flash = () => {
      const delay = Math.random() * 3000 + 1000;
      timeoutRef.current = setTimeout(() => {
         const oldBg = scene.background;
         scene.background = new THREE.Color(0xffffff);
         setTimeout(() => { 
            scene.background = oldBg; 
            flash();
         }, 100);
      }, delay);
    };
    
    flash();
    return () => clearTimeout(timeoutRef.current);
  }, [weather, scene]);
  
  return null;
});
