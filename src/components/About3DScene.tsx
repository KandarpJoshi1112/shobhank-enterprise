"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, Sphere, Trail, Points, PointMaterial, Html } from "@react-three/drei";
import * as THREE from "three";

// ─── Constants & Curve Definition ───
const CHINA_POS = new THREE.Vector3(2.5, -0.5, -1);
const INDIA_POS = new THREE.Vector3(-2.5, -1, 1);
const MID_POS = new THREE.Vector3(0, 1.5, 0); // Control point for the arc

const routeCurve = new THREE.QuadraticBezierCurve3(CHINA_POS, MID_POS, INDIA_POS);
const routePoints = routeCurve.getPoints(50);

// ─── Glowing Path (Energy Flow) ───
function GlowingRoute() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const lineRef = useRef<any>(null);

  useFrame(() => {
    if (lineRef.current?.material) {
      lineRef.current.material.dashOffset -= 0.008; // Energy flow speed
    }
  });

  return (
    <Line
      ref={lineRef}
      points={routePoints}
      color="#C07A50"
      lineWidth={2.5}
      transparent
      opacity={0.6}
      dashed
      dashSize={0.4}
      dashScale={2}
      dashOffset={0}
    />
  );
}

// ─── Node Markers ───
function Node({ position, color, label }: { position: THREE.Vector3; color: string; label: string }) {
  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      {/* Outer Glow */}
      <mesh>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.2} depthWrite={false} />
      </mesh>
      <Html position={[0, -0.4, 0]} center zIndexRange={[100, 0]}>
        <div className="text-[10px] font-semibold tracking-widest uppercase text-white/60 whitespace-nowrap drop-shadow-md">
          {label}
        </div>
      </Html>
    </group>
  );
}

// ─── 3D Cargo Ship & Contextual Tags ───
function CargoShip({ isHovered }: { isHovered: boolean }) {
  const shipRef = useRef<THREE.Group>(null);
  
  // Refs for the contextual HTML tags
  const tag1Ref = useRef<HTMLDivElement>(null);
  const tag2Ref = useRef<HTMLDivElement>(null);
  const tag3Ref = useRef<HTMLDivElement>(null);

  const [t, setT] = useState(0);

  // Minimal aesthetic materials
  const shipMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: "#e2e8f0", roughness: 0.2, metalness: 0.8 }), []);
  const container1Mat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1A6B6B", roughness: 0.4 }), []);
  const container2Mat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#C07A50", roughness: 0.4 }), []);

  useFrame((state, delta) => {
    if (!shipRef.current) return;

    // Adjust speed: total loop 6-8 seconds. delta is time since last frame (~0.016s). 
    // To complete in 7s, speed = 1 / 7 = ~0.14
    const speed = isHovered ? 0.08 : 0.14; 
    let currentT = t;
    setT((prev) => {
      const next = prev + delta * speed;
      currentT = next >= 1 ? 0 : next;
      return currentT;
    });

    const position = routeCurve.getPointAt(currentT);
    const tangent = routeCurve.getTangentAt(currentT).normalize();
    
    // Float offset
    const floatOffset = Math.sin(state.clock.elapsedTime * 2.5) * 0.05;
    
    shipRef.current.position.copy(position);
    shipRef.current.position.y += floatOffset;

    // Look ahead
    const target = position.clone().add(tangent);
    shipRef.current.lookAt(target);

    // Scale
    const targetScale = isHovered ? 1.15 : 1;
    shipRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);

    // --- Update Contextual Tags Opacity directly via DOM refs ---
    // Tag 1 (Quality Verified): Appears early (t: 0.1 to 0.3)
    if (tag1Ref.current) {
      const opacity = currentT > 0.05 && currentT < 0.35 ? Math.sin(((currentT - 0.05) / 0.3) * Math.PI) : 0;
      tag1Ref.current.style.opacity = opacity.toFixed(2);
      tag1Ref.current.style.transform = `translateY(${(1 - opacity) * 10}px)`;
    }
    
    // Tag 2 (In Transit): Appears mid (t: 0.4 to 0.65)
    if (tag2Ref.current) {
      const opacity = currentT > 0.35 && currentT < 0.7 ? Math.sin(((currentT - 0.35) / 0.35) * Math.PI) : 0;
      tag2Ref.current.style.opacity = opacity.toFixed(2);
      tag2Ref.current.style.transform = `translateY(${(1 - opacity) * 10}px)`;
    }

    // Tag 3 (Customs Cleared): Appears late (t: 0.75 to 0.95)
    if (tag3Ref.current) {
      const opacity = currentT > 0.7 && currentT < 0.98 ? Math.sin(((currentT - 0.7) / 0.28) * Math.PI) : 0;
      tag3Ref.current.style.opacity = opacity.toFixed(2);
      tag3Ref.current.style.transform = `translateY(${(1 - opacity) * 10}px)`;
    }
  });

  return (
    <>
      <group ref={shipRef}>
        {/* Trail */}
        <Trail width={0.5} length={3} color="#C07A50" attenuation={(t) => t * t}>
          <mesh position={[0, 0, -0.3]}>
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshBasicMaterial color="#C07A50" transparent opacity={0.4} />
          </mesh>
        </Trail>

        {/* Hull */}
        <mesh material={shipMaterial} position={[0, -0.04, 0]}>
          <boxGeometry args={[0.2, 0.08, 0.6]} />
        </mesh>
        {/* Bridge */}
        <mesh material={shipMaterial} position={[0, 0.04, -0.2]}>
          <boxGeometry args={[0.15, 0.1, 0.12]} />
        </mesh>
        {/* Containers */}
        <mesh material={container1Mat} position={[0, 0.04, 0.08]}>
          <boxGeometry args={[0.18, 0.09, 0.3]} />
        </mesh>
        <mesh material={container2Mat} position={[0, 0.09, 0.04]}>
          <boxGeometry args={[0.14, 0.08, 0.2]} />
        </mesh>

        {/* Underglow Ripple */}
        <mesh position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.6, 1]} />
          <meshBasicMaterial color="#1A6B6B" transparent opacity={0.2} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      </group>

      {/* Contextual Info Tags (Fixed positions in 3D space, relative to path) */}
      <Html position={[routeCurve.getPointAt(0.2).x, routeCurve.getPointAt(0.2).y + 0.5, routeCurve.getPointAt(0.2).z]} center zIndexRange={[100, 0]}>
        <div ref={tag1Ref} className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full shadow-xl opacity-0 transition-none will-change-transform">
          <div className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
          <span className="text-[10px] uppercase tracking-wider text-white font-medium whitespace-nowrap">Quality Verified</span>
        </div>
      </Html>

      <Html position={[routeCurve.getPointAt(0.55).x, routeCurve.getPointAt(0.55).y - 0.6, routeCurve.getPointAt(0.55).z]} center zIndexRange={[100, 0]}>
        <div ref={tag2Ref} className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full shadow-xl opacity-0 transition-none will-change-transform">
          <div className="w-1.5 h-1.5 rounded-full bg-copper animate-pulse" />
          <span className="text-[10px] uppercase tracking-wider text-white font-medium whitespace-nowrap">In Transit</span>
        </div>
      </Html>

      <Html position={[routeCurve.getPointAt(0.85).x, routeCurve.getPointAt(0.85).y + 0.5, routeCurve.getPointAt(0.85).z]} center zIndexRange={[100, 0]}>
        <div ref={tag3Ref} className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full shadow-xl opacity-0 transition-none will-change-transform">
          <div className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
          <span className="text-[10px] uppercase tracking-wider text-white font-medium whitespace-nowrap">Customs Cleared</span>
        </div>
      </Html>
    </>
  );
}

// ─── Abstract Earth Segment ───
function EarthSegment() {
  return (
    <group position={[0, -12, 0]}>
      {/* Dark horizon */}
      <Sphere args={[11, 64, 64]}>
        <meshStandardMaterial color="#0a1118" roughness={0.8} metalness={0.2} />
      </Sphere>
      
      {/* Subtle grid lines */}
      <Sphere args={[11.02, 32, 32]}>
        <meshBasicMaterial color="#1A6B6B" wireframe transparent opacity={0.06} />
      </Sphere>
    </group>
  );
}

// ─── Background Dust ───
function BackgroundDust() {
  const count = 150;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15; // x
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8 + 2; // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 4; // z
    }
    return pos;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.015;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#C07A50" size={0.03} depthWrite={false} opacity={0.3} />
    </Points>
  );
}

// ─── Main Scene Component ───
export default function About3DScene() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="w-full h-[450px] lg:h-[550px] rounded-2xl bg-gradient-to-b from-[#111c26] to-[#0a1118] shadow-[0_30px_60px_-15px_rgba(26,107,107,0.3)] overflow-hidden relative border border-white/5"
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
    >
      <Canvas camera={{ position: [0, 1.5, 6], fov: 45 }} gl={{ antialias: true }}>
        {/* Soft fog for depth */}
        <fog attach="fog" args={["#0a1118", 4, 12]} />
        
        {/* Cinematic Lighting */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 10, 5]} intensity={1.5} color="#e8f4f4" />
        <pointLight position={[-2, 2, -2]} intensity={1.2} color="#1A6B6B" />
        <pointLight position={[2, 2, 2]} intensity={0.8} color="#C07A50" />
        
        <group>
          {/* Base Elements */}
          <EarthSegment />
          <BackgroundDust />

          {/* Trade Route */}
          <GlowingRoute />
          
          {/* China & India Nodes */}
          <Node position={CHINA_POS} color="#C07A50" label="China" />
          <Node position={INDIA_POS} color="#1A6B6B" label="India" />

          {/* Ship with interactive contextual tags */}
          <CargoShip isHovered={isHovered} />
        </group>
      </Canvas>

      {/* Decorative overlay glow */}
      <div className="absolute inset-0 bg-teal/5 pointer-events-none mix-blend-screen" />
    </div>
  );
}
