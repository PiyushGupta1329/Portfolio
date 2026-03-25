import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';

const RainDrop = ({ speed, initialPos }) => {
  const mesh = useRef();
  
  useFrame(() => {
    mesh.current.position.y -= speed;
    if (mesh.current.position.y < -15) {
      mesh.current.position.y = 15;
    }
  });

  return (
    <mesh ref={mesh} position={initialPos}>
      <capsuleGeometry args={[0.02, 0.4, 4, 8]} />
      <meshStandardMaterial color="#f472b6" transparent opacity={0.3} />
    </mesh>
  );
};

const PinkRain = () => {
  const count = 250;
  const drops = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      initialPos: [
        (Math.random() - 0.5) * 40,
        Math.random() * 40 - 20,
        Math.random() * -20 // Keep them mostly behind content
      ],
      speed: 0.1 + Math.random() * 0.15
    }));
  }, []);

  return (
    <group>
      {drops.map((drop, i) => (
        <RainDrop key={i} {...drop} />
      ))}
    </group>
  );
};

const GlobalBackground = () => {
  return (
    <div className="fixed inset-0 -z-50 pointer-events-none bg-[#131318]">
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#f472b6" />
          <PinkRain />
          <Stars 
            radius={100} 
            depth={50} 
            count={6000} 
            factor={4} 
            saturation={0} 
            fade 
            speed={1} 
          />
        </Suspense>
      </Canvas>
      
      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#131318]/20 to-[#131318]/80 pointer-events-none" />
    </div>
  );
};

export default GlobalBackground;
