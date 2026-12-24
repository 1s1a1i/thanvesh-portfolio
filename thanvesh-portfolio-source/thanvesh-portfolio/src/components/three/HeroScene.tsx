import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import { useRef } from 'react';
import type { Group, Mesh } from 'three';

interface SceneProps {
  reducedMotion: boolean;
}

/** Slowly rotating glowing core with an orbital ring, mouse-parallax and floating particles. */
function Core({ reducedMotion }: SceneProps) {
  const group = useRef<Group>(null);
  const core = useRef<Mesh>(null);
  const ring = useRef<Mesh>(null);
  const pointer = useThree((state) => state.pointer);

  useFrame((_state, delta) => {
    if (!group.current) return;
    const speed = reducedMotion ? 0 : 1;

    // Parallax: lean the whole object toward the pointer (smoothed).
    const targetX = pointer.y * 0.25;
    const targetY = pointer.x * 0.4;
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.05;
    group.current.rotation.y += (targetY - group.current.rotation.y) * 0.05;

    if (core.current) core.current.rotation.y += delta * 0.15 * speed;
    if (ring.current) ring.current.rotation.z += delta * 0.08 * speed;
  });

  return (
    <group ref={group}>
      {/* Inner core */}
      <mesh ref={core}>
        <icosahedronGeometry args={[1.25, 4]} />
        <meshStandardMaterial
          color="#2a1450"
          emissive="#9B5CFF"
          emissiveIntensity={0.55}
          roughness={0.35}
          metalness={0.4}
        />
      </mesh>

      {/* Wireframe skin */}
      <mesh>
        <icosahedronGeometry args={[1.3, 2]} />
        <meshBasicMaterial color="#B68AFF" wireframe transparent opacity={0.22} />
      </mesh>

      {/* Atmospheric halo */}
      <mesh>
        <sphereGeometry args={[1.9, 48, 48]} />
        <meshBasicMaterial color="#9B5CFF" transparent opacity={0.08} depthWrite={false} />
      </mesh>

      {/* Orbital ring */}
      <mesh ref={ring} rotation={[Math.PI / 2.6, 0.2, 0]}>
        <torusGeometry args={[2.25, 0.012, 16, 180]} />
        <meshBasicMaterial color="#D5B8FF" transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

export default function HeroScene({ reducedMotion }: SceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[3, 3, 4]} intensity={60} color="#B68AFF" />
      <pointLight position={[-4, -2, 2]} intensity={35} color="#9B5CFF" />
      <Core reducedMotion={reducedMotion} />
      <Sparkles
        count={reducedMotion ? 0 : 90}
        scale={[9, 6, 4]}
        size={2.2}
        speed={reducedMotion ? 0 : 0.35}
        color="#D5B8FF"
        opacity={0.8}
      />
    </Canvas>
  );
}
