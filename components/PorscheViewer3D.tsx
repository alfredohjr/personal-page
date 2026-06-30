"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Stage, PresentationControls, Environment } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

// We try to load the model the user places in /public/models/cyberpunk_helmet.glb
// If it fails or doesn't exist, we render a fallback visual.
function CyberpunkModel() {
  try {
    const { scene } = useGLTF("/models/cyberpunk_helmet.glb");
    
    // Add some cool cyber-lighting to the imported model materials if possible
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        if (child.material) {
          // Increase metalness for that night-city shine
          child.material.envMapIntensity = 2;
          child.material.needsUpdate = true;
        }
      }
    });

    return <primitive object={scene} scale={1} position={[0, -0.5, 0]} />;
  } catch (err) {
    // Fallback if the file isn't found yet
    return (
      <mesh>
        <boxGeometry args={[2.2, 0.6, 4.5]} />
        <meshStandardMaterial color="#9ca3af" metalness={0.8} roughness={0.2} wireframe />
        <mesh position={[0, 1, 0]}>
           <torusGeometry args={[1, 0.05, 16, 100]} />
           <meshBasicMaterial color="#ff0044" />
        </mesh>
      </mesh>
    );
  }
}

export default function PorscheViewer3D() {
  return (
    <div className="bg-[#07080a] border border-muted/20 rounded-[2.5rem] shadow-2xl w-full h-[500px] overflow-hidden relative">
      <div className="absolute top-4 left-4 z-10 pointer-events-none bg-background/80 backdrop-blur-md px-4 py-2 rounded-xl border border-muted/20 text-sm">
        <p className="font-bold text-foreground uppercase tracking-widest text-[#ff0044]">Cyberpunk Battle Helmet</p>
        <p className="text-muted text-xs mt-1">Drag to rotate • Scroll to zoom</p>
      </div>
      
      <Canvas shadows dpr={[1, 2]} camera={{ fov: 45, position: [5, 2, 5] }}>
        <color attach="background" args={['#07080a']} />
        
        <Suspense fallback={null}>
          <Environment preset="night" environmentIntensity={1.5} />
          <PresentationControls 
            speed={1.5} 
            global 
            zoom={0.5} 
            polar={[-0.1, Math.PI / 4]} 
            azimuth={[-Infinity, Infinity]}
          >
            <Stage environment="night" intensity={0.5} castShadow={false} adjustCamera={1.2}>
              <CyberpunkModel />
            </Stage>
          </PresentationControls>
        </Suspense>
      </Canvas>
      
      {/* Decorative Cyberpunk UI Elements */}
      <div className="absolute bottom-4 right-4 text-xs font-mono text-[#ff0044] opacity-50">
        SYS.REQ. // MODEL_ARASAKA_COMBAT_HELMET
      </div>
    </div>
  );
}
// Preload the model if it exists
useGLTF.preload("/models/cyberpunk_helmet.glb");
