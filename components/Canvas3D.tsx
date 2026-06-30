"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PointMaterial, Points } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function DataFlowNetwork() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  const particleCount = 800; // Reduced for performance with line calculations
  const maxDistance = 0.8; // Maximum distance to draw a line between two nodes

  // Generate node positions
  const { positions, originalPositions } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const orig = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount; i++) {
      // Create a more dispersed spherical/cylindrical core
      const radius = 2 + Math.random() * 2.5;
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      
      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
      
      orig[i * 3] = pos[i * 3];
      orig[i * 3 + 1] = pos[i * 3 + 1];
      orig[i * 3 + 2] = pos[i * 3 + 2];
    }
    return { positions: pos, originalPositions: orig };
  }, [particleCount]);

  useFrame(({ clock }) => {
    if (!pointsRef.current || !linesRef.current) return;
    
    const time = clock.getElapsedTime();
    
    // 1. Gently animate the particles
    const positionsAttr = pointsRef.current.geometry.attributes.position;
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      // Add a slight wavy motion using sine waves
      positionsAttr.array[i3] = originalPositions[i3] + Math.sin(time + originalPositions[i3]) * 0.1;
      positionsAttr.array[i3 + 1] = originalPositions[i3 + 1] + Math.cos(time + originalPositions[i3 + 1]) * 0.1;
      positionsAttr.array[i3 + 2] = originalPositions[i3 + 2] + Math.sin(time + originalPositions[i3 + 2]) * 0.1;
    }
    positionsAttr.needsUpdate = true;

    // 2. Rotate the entire system
    pointsRef.current.rotation.y = time * 0.05;
    linesRef.current.rotation.y = time * 0.05;

    // 3. Recalculate connections (lines) between close particles
    const linePositions = [];
    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        const dx = positionsAttr.array[i * 3] - positionsAttr.array[j * 3];
        const dy = positionsAttr.array[i * 3 + 1] - positionsAttr.array[j * 3 + 1];
        const dz = positionsAttr.array[i * 3 + 2] - positionsAttr.array[j * 3 + 2];
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < maxDistance * maxDistance) {
          linePositions.push(
            positionsAttr.array[i * 3],
            positionsAttr.array[i * 3 + 1],
            positionsAttr.array[i * 3 + 2],
            positionsAttr.array[j * 3],
            positionsAttr.array[j * 3 + 1],
            positionsAttr.array[j * 3 + 2]
          );
        }
      }
    }

    const lineGeometry = linesRef.current.geometry;
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    lineGeometry.attributes.position.needsUpdate = true;
  });

  return (
    <group>
      <Points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
            args={[positions, 3]}
          />
        </bufferGeometry>
        <PointMaterial 
          transparent 
          color="#8b5cf6" 
          size={0.06} 
          sizeAttenuation={true} 
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
      
      <lineSegments ref={linesRef}>
        <bufferGeometry />
        <lineBasicMaterial 
          color="#3b82f6" 
          transparent 
          opacity={0.2} 
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

export default function Canvas3D() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#07080a]">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        {/* Soft fog to blend edges */}
        <fog attach="fog" args={["#07080a", 5, 20]} />
        
        <ambientLight intensity={0.5} />
        
        <DataFlowNetwork />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          autoRotate 
          autoRotateSpeed={0.5} 
          maxPolarAngle={Math.PI / 2 + 0.2}
          minPolarAngle={Math.PI / 2 - 0.2}
        />
      </Canvas>
    </div>
  );
}
