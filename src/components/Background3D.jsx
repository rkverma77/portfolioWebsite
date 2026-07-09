import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

const NODE_COUNT = 80;

function Constellation({ isDarkMode }) {
  const groupRef = useRef();
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
  }, []);
  
  const nodes = useMemo(() => {
    const pts = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      pts.push(new THREE.Vector3(
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 12
      ));
    }
    return pts;
  }, []);

  const lines = useMemo(() => {
    const lns = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 2.5) {
          lns.push([nodes[i], nodes[j]]);
        }
      }
    }
    return lns;
  }, [nodes]);

  useFrame((state, delta) => {
    if (groupRef.current && !reducedMotion) {
      // Extremely slow autonomous orbit
      groupRef.current.rotation.y += delta * 0.01;
      groupRef.current.rotation.x += delta * 0.005;
      
      // Subtle parallax offset driven by pointer
      groupRef.current.position.x += (state.pointer.x * 0.3 - groupRef.current.position.x) * 0.05;
      groupRef.current.position.y += (state.pointer.y * 0.3 - groupRef.current.position.y) * 0.05;

      const scrollY = window.scrollY;
      
      // WARP SPEED EFFECT
      // 1. Shoot the camera deep into the constellation
      const targetZ = Math.max(-5, 8 - (scrollY * 0.003));
      state.camera.position.z += (targetZ - state.camera.position.z) * 0.1;
      
      // Reset Y and X position in case it was changed previously
      state.camera.position.y += (0 - state.camera.position.y) * 0.1;
      state.camera.rotation.x += (0 - state.camera.rotation.x) * 0.1;

      if (groupRef.current) {
        // 2. Spin the constellation rapidly based on scroll to create a tunnel effect
        groupRef.current.rotation.z = -(scrollY * 0.002);
        
        // Keep ambient rotation
        groupRef.current.rotation.y = (state.clock.elapsedTime * 0.05) + (scrollY * 0.0005);
        groupRef.current.rotation.x = state.clock.elapsedTime * 0.02;
      }
      
      state.camera.lookAt(0, 0, 0);
    }
  });

  return (
    <group ref={groupRef}>
      {lines.map((pts, i) => (
        <Line 
          key={`line-${i}`} 
          points={pts} 
          color={isDarkMode ? "#4FD8E8" : "#0EA5E9"} 
          opacity={0.15} 
          transparent 
          lineWidth={0.5} 
        />
      ))}
      {nodes.map((pos, i) => (
        <Node key={`node-${i}`} position={pos} index={i} isDarkMode={isDarkMode} />
      ))}
    </group>
  );
}

function Node({ position, index, isDarkMode }) {
  const [hovered, setHovered] = useState(false);
  
  return (
    <group position={position}>
      <mesh 
        onPointerOver={() => setHovered(true)} 
        onPointerOut={() => setHovered(false)}
      >
        <icosahedronGeometry args={[0.08, 0]} />
        <meshBasicMaterial 
          color={hovered ? (isDarkMode ? '#C97D4E' : '#EA580C') : (isDarkMode ? '#5B6572' : '#64748B')} 
          wireframe={true} 
        />
      </mesh>
      
      {/* Node Label appears on hover */}
      {hovered && (
        <mesh position={[0.2, 0.2, 0]}>
          <planeGeometry args={[0, 0]} />
          <meshBasicMaterial transparent opacity={0} />
          {/* HTML overlay for label */}
        </mesh>
      )}
    </group>
  );
}

const Background3D = () => {
  const { isDarkMode } = useTheme();
  
  return (
    <div className="fixed inset-0 w-full h-full -z-10 pointer-events-auto bg-void">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 2]}>
        <Constellation isDarkMode={isDarkMode} />
      </Canvas>
    </div>
  );
};

export default Background3D;
