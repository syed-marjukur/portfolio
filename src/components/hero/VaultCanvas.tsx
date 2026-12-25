"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer } from "@react-three/drei";

export interface VaultCanvasProps {
  onContextLost?: () => void;
}

interface ShardTransform {
  id: number;
  normal: THREE.Vector3;
  quaternion: THREE.Quaternion;
  baseDistance: number;
  phase: number;
  speed: number;
  amplitude: number;
  rollOffset: number;
}

function createRoundedTriangleShape(radius: number, cornerRadius: number): THREE.Shape {
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i < 3; i++) {
    const angle = (i * Math.PI * 2) / 3 + Math.PI / 2;
    pts.push(new THREE.Vector2(Math.cos(angle) * radius, Math.sin(angle) * radius));
  }

  const shape = new THREE.Shape();
  for (let i = 0; i < 3; i++) {
    const prev = pts[(i + 2) % 3];
    const curr = pts[i];
    const next = pts[(i + 1) % 3];

    const toPrev = prev.clone().sub(curr).normalize();
    const toNext = next.clone().sub(curr).normalize();

    const p1 = curr.clone().addScaledVector(toPrev, cornerRadius);
    const p2 = curr.clone().addScaledVector(toNext, cornerRadius);

    if (i === 0) {
      shape.moveTo(p1.x, p1.y);
    } else {
      shape.lineTo(p1.x, p1.y);
    }
    shape.quadraticCurveTo(curr.x, curr.y, p2.x, p2.y);
  }
  shape.closePath();
  return shape;
}

function GimbalTicks({
  count,
  radius,
  tickLength,
  tickThickness,
  color,
  emissive = "#000000",
  emissiveIntensity = 0,
  alternateEmerald = false,
}: {
  count: number;
  radius: number;
  tickLength: number;
  tickThickness: number;
  color: string;
  emissive?: string;
  emissiveIntensity?: number;
  alternateEmerald?: boolean;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const tickGeo = useMemo(
    () => new THREE.BoxGeometry(tickThickness, tickLength, tickThickness),
    [tickLength, tickThickness]
  );

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const dummy = new THREE.Object3D();
    const baseColor = new THREE.Color(color);
    const accentColor = new THREE.Color("#10B981");

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const isMajor = i % 6 === 0;
      dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      dummy.rotation.set(0, 0, angle - Math.PI / 2);
      dummy.scale.set(isMajor ? 1.5 : 1, isMajor ? 1.65 : 0.72, isMajor ? 1.4 : 0.9);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      if (alternateEmerald) {
        mesh.setColorAt(i, isMajor ? accentColor : baseColor);
      }
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [count, radius, color, alternateEmerald]);

  useEffect(() => {
    return () => {
      tickGeo.dispose();
    };
  }, [tickGeo]);

  return (
    <instancedMesh ref={meshRef} args={[tickGeo, undefined, count]}>
      <meshStandardMaterial
        color={alternateEmerald ? "#ffffff" : color}
        metalness={0.75}
        roughness={0.28}
        emissive={emissive}
        emissiveIntensity={emissiveIntensity}
        toneMapped={false}
      />
    </instancedMesh>
  );
}

function VaultAssembly() {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const middleRingRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const coreGroupRef = useRef<THREE.Group>(null);
  const heartRef = useRef<THREE.Mesh>(null);
  const shardRefs = useRef<(THREE.Group | null)[]>([]);
  const pointerHoveredRef = useRef(false);

  // Build beveled smoked-glass shard geometry once and clean up on unmount
  const { shardGeometry, shardEdgesGeometry, coreGeo, coreEdgesGeo, shards } =
    useMemo(() => {
      const triShape = createRoundedTriangleShape(1.12, 0.22);
      const extrudeGeo = new THREE.ExtrudeGeometry(triShape, {
        depth: 0.085,
        bevelEnabled: true,
        bevelThickness: 0.055,
        bevelSize: 0.045,
        bevelSegments: 3,
        curveSegments: 8,
      });
      extrudeGeo.center();

      const edgesGeo = new THREE.EdgesGeometry(extrudeGeo, 28);
      const innerIco = new THREE.IcosahedronGeometry(0.58, 0);
      const innerEdges = new THREE.EdgesGeometry(innerIco, 1);

      // 8 octahedral face directions
      const up = new THREE.Vector3(0, 0, 1);
      const signs: [number, number, number][] = [
        [1, 1, 1],
        [-1, 1, 1],
        [1, -1, 1],
        [-1, -1, 1],
        [1, 1, -1],
        [-1, 1, -1],
        [1, -1, -1],
        [-1, -1, -1],
      ];

      const shardList: ShardTransform[] = signs.map(([sx, sy, sz], idx) => {
        const normal = new THREE.Vector3(sx, sy, sz).normalize();
        const quat = new THREE.Quaternion().setFromUnitVectors(up, normal);
        // Flip alternating shards cleanly to interlock around the octahedral shell
        if (sx * sy * sz < 0) {
          const flip = new THREE.Quaternion().setFromAxisAngle(normal, Math.PI / 3);
          quat.premultiply(flip);
        }

        return {
          id: idx,
          normal,
          quaternion: quat,
          baseDistance: 0.86,
          phase: idx * 0.82,
          speed: 0.42 + (idx % 3) * 0.09,
          amplitude: 0.085 + (idx % 2) * 0.03,
          rollOffset: idx % 2 === 0 ? 1 : -1,
        };
      });

      return {
        shardGeometry: extrudeGeo,
        shardEdgesGeometry: edgesGeo,
        coreGeo: innerIco,
        coreEdgesGeo: innerEdges,
        shards: shardList,
      };
    }, []);

  useEffect(() => {
    return () => {
      shardGeometry.dispose();
      shardEdgesGeometry.dispose();
      coreGeo.dispose();
      coreEdgesGeo.dispose();
    };
  }, [shardGeometry, shardEdgesGeometry, coreGeo, coreEdgesGeo]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const hoverExpand = pointerHoveredRef.current ? 0.14 : 0;

    // Damped mouse parallax on root vault group (zero React state updates)
    const root = rootRef.current;
    if (root) {
      const targetRotY = state.pointer.x * 0.36 + t * 0.09;
      const targetRotX = -state.pointer.y * 0.24 + 0.16;
      root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, targetRotY, delta * 3.2);
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, targetRotX, delta * 3.2);
    }

    // Drift obsidian shell shards along face normals on slow sine waves
    for (let i = 0; i < shards.length; i++) {
      const shard = shards[i];
      const group = shardRefs.current[i];
      if (!group) continue;
      const wave = Math.sin(t * shard.speed + shard.phase) * 0.5 + 0.5;
      const dist = shard.baseDistance + wave * shard.amplitude + hoverExpand;
      group.position.copy(shard.normal).multiplyScalar(dist);
      group.rotation.set(
        Math.sin(t * 0.28 + shard.phase) * 0.035 * shard.rollOffset,
        Math.cos(t * 0.24 + shard.phase) * 0.035,
        0
      );
    }

    // Independent precision gimbal rotation
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.09;
      outerRingRef.current.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.22) * 0.05;
    }
    if (middleRingRef.current) {
      middleRingRef.current.rotation.z -= delta * 0.15;
      middleRingRef.current.rotation.y = -Math.PI * 0.24 + Math.cos(t * 0.27) * 0.06;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x += delta * 0.18;
      innerRingRef.current.rotation.y += delta * 0.11;
    }

    // Inner cryptographic core counter-rotation + emerald pulse
    if (coreGroupRef.current) {
      coreGroupRef.current.rotation.y -= delta * 0.24;
      coreGroupRef.current.rotation.z += delta * 0.09;
    }
    if (heartRef.current) {
      const pulse = 1 + Math.sin(t * 1.9) * 0.08;
      heartRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.26}>
      <group
        ref={rootRef}
        scale={1.08}
        onPointerOver={() => {
          pointerHoveredRef.current = true;
        }}
        onPointerOut={() => {
          pointerHoveredRef.current = false;
        }}
      >
        {/* Inner pulsing emerald heart */}
        <mesh ref={heartRef}>
          <octahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial
            color="#34D399"
            emissive="#10B981"
            emissiveIntensity={2.1}
            roughness={0.2}
            metalness={0.1}
            toneMapped={false}
          />
        </mesh>

        {/* Emerald inner point light illuminating shard inner bevels */}
        <pointLight color="#10B981" intensity={4.8} distance={5.5} decay={2} />

        {/* Inner faceted obsidian cryptographic core + emerald wireframe cage */}
        <group ref={coreGroupRef}>
          <mesh geometry={coreGeo}>
            <meshPhysicalMaterial
              color="#0D1112"
              roughness={0.22}
              metalness={0.32}
              clearcoat={0.95}
              clearcoatRoughness={0.08}
              iridescence={0.8}
              iridescenceIOR={1.34}
              iridescenceThicknessRange={[220, 620]}
              emissive="#064E3B"
              emissiveIntensity={0.55}
              envMapIntensity={1.4}
            />
          </mesh>
          <lineSegments geometry={coreEdgesGeo} scale={1.035}>
            <lineBasicMaterial color="#10B981" transparent opacity={0.82} />
          </lineSegments>
        </group>

        {/* Precision Gimbal Ring 1 — Outer machined dial */}
        <group ref={outerRingRef}>
          <mesh>
            <torusGeometry args={[1.95, 0.022, 16, 128]} />
            <meshPhysicalMaterial
              color="#1A1D24"
              metalness={0.82}
              roughness={0.26}
              clearcoat={0.6}
              envMapIntensity={1.35}
            />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 6]}>
            <torusGeometry args={[1.86, 0.008, 12, 128]} />
            <meshStandardMaterial
              color="#10B981"
              emissive="#10B981"
              emissiveIntensity={0.9}
              transparent
              opacity={0.75}
              toneMapped={false}
            />
          </mesh>
          <GimbalTicks
            count={48}
            radius={1.95}
            tickLength={0.075}
            tickThickness={0.012}
            color="#6B7280"
            alternateEmerald
          />
        </group>

        {/* Precision Gimbal Ring 2 — Angled mid ring */}
        <group ref={middleRingRef}>
          <mesh>
            <torusGeometry args={[1.56, 0.018, 16, 108]} />
            <meshPhysicalMaterial
              color="#23262F"
              metalness={0.78}
              roughness={0.24}
              clearcoat={0.7}
              iridescence={0.4}
              envMapIntensity={1.25}
            />
          </mesh>
          <GimbalTicks
            count={36}
            radius={1.56}
            tickLength={0.06}
            tickThickness={0.011}
            color="#8A8F98"
            emissive="#10B981"
            emissiveIntensity={0.18}
          />
        </group>

        {/* Precision Gimbal Ring 3 — Inner vertical bezel */}
        <group ref={innerRingRef}>
          <mesh>
            <torusGeometry args={[1.18, 0.012, 12, 96]} />
            <meshStandardMaterial
              color="#10B981"
              emissive="#10B981"
              emissiveIntensity={1.1}
              transparent
              opacity={0.58}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* 8 Outer chamfered smoked-glass octahedral shell shards */}
        {shards.map((shard, idx) => (
          <group
            key={shard.id}
            ref={(el) => {
              shardRefs.current[idx] = el;
            }}
          >
            <group quaternion={shard.quaternion}>
              <mesh geometry={shardGeometry}>
                <meshPhysicalMaterial
                  color="#14151A"
                  roughness={0.28}
                  metalness={0.18}
                  clearcoat={0.85}
                  clearcoatRoughness={0.12}
                  iridescence={0.65}
                  iridescenceIOR={1.32}
                  iridescenceThicknessRange={[250, 650]}
                  specularIntensity={0.85}
                  envMapIntensity={1.25}
                />
              </mesh>
              <lineSegments geometry={shardEdgesGeometry}>
                <lineBasicMaterial
                  color={idx % 2 === 0 ? "#9CA3AF" : "#10B981"}
                  transparent
                  opacity={idx % 2 === 0 ? 0.24 : 0.34}
                />
              </lineSegments>
            </group>
          </group>
        ))}
      </group>
    </Float>
  );
}

export function VaultCanvas({ onContextLost }: VaultCanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.25, 6.2], fov: 36, near: 0.1, far: 50 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.18,
      }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
      onCreated={({ gl }) => {
        const canvas = gl.domElement;
        const handleLost = (e: Event) => {
          e.preventDefault();
          onContextLost?.();
        };
        canvas.addEventListener("webglcontextlost", handleLost, false);
      }}
      aria-label="Interactive 3D obsidian and smoked-glass security vault core"
    >
      {/* Subtle studio lighting */}
      <ambientLight intensity={0.22} color="#CBD5E1" />
      <directionalLight
        position={[-4.5, 5.5, 5]}
        intensity={1.75}
        color="#E2E8F0"
      />
      <directionalLight
        position={[4.5, -3.5, 2.5]}
        intensity={0.95}
        color="#10B981"
      />

      {/* Procedural Studio Environment via Lightformers */}
      <Environment resolution={256} frames={1}>
        {/* Cool slate/white top-left key */}
        <Lightformer
          form="rect"
          intensity={3.1}
          color="#E2E8F0"
          scale={[6, 3.5, 1]}
          position={[-4, 4, 3]}
          target={[0, 0, 0]}
        />
        {/* Crisp emerald rim from bottom-right */}
        <Lightformer
          form="rect"
          intensity={3.4}
          color="#10B981"
          scale={[5, 2.2, 1]}
          position={[4.5, -3, 2]}
          target={[0, 0, 0]}
        />
        {/* Subtle violet-blue back edge matching facet-glass iridescence */}
        <Lightformer
          form="rect"
          intensity={2.1}
          color="#818CF8"
          scale={[6, 4, 1]}
          position={[2.5, 2.5, -5]}
          target={[0, 0, 0]}
        />
        {/* Overhead thin specular strip */}
        <Lightformer
          form="ring"
          intensity={1.3}
          color="#F8FAFC"
          scale={5}
          position={[0, 5.5, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        />
      </Environment>

      <VaultAssembly />
    </Canvas>
  );
}

export default VaultCanvas;
