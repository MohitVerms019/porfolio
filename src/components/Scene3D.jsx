import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars, Sparkles, MeshDistortMaterial, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

/*
  Palette — brushed silver & chrome on matte black/graphite:
  Black #090A0B · Graphite #191B1D · Charcoal #35383B · Silver #A5A7A8 · Ivory #F1F0EC
*/
const PALETTE = {
  black: '#090A0B',
  graphite: '#191B1D',
  charcoal: '#35383B',
  silver: '#A5A7A8',
  ivory: '#F1F0EC',
};

/** Cinematic camera that gently follows the mouse. */
function Rig() {
  const { camera, pointer } = useThree();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const target = new THREE.Vector3(
      pointer.x * 1.4,
      pointer.y * 0.7 + Math.sin(t * 0.25) * 0.15,
      8
    );
    camera.position.lerp(target, 0.04);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/** Central sculptural object — polished chrome / brushed silver. */
function Centrepiece() {
  const mesh = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (mesh.current) {
      mesh.current.rotation.x = t * 0.12;
      mesh.current.rotation.y = t * 0.18;
    }
  });
  return (
    <mesh ref={mesh} position={[2.6, 0.1, 0]}>
      <torusKnotGeometry args={[1.05, 0.32, 220, 36]} />
      <MeshDistortMaterial
        color={PALETTE.silver}
        metalness={1.0}
        roughness={0.22}
        distort={0.15}
        speed={1.1}
        envMapIntensity={1.4}
      />
    </mesh>
  );
}

/** Orbiting "tools" — monochrome metal blocks in silver / ivory / charcoal tones. */
function OrbitingTools() {
  const group = useRef();
  const tools = useMemo(
    () => [
      { label: 'Java', color: PALETTE.ivory, pos: [4.4, 1.5, -0.5], size: [1.1, 0.45, 0.08] },
      { label: 'Python', color: PALETTE.silver, pos: [1.2, 1.9, -1], size: [1.3, 0.45, 0.08] },
      { label: 'Three.js', color: PALETTE.charcoal, pos: [4.2, -1.3, 0.4], size: [1.35, 0.45, 0.08] },
      { label: 'React', color: PALETTE.silver, pos: [1.0, -1.6, -0.3], size: [1.1, 0.45, 0.08] },
    ],
    []
  );
  useFrame((state) => {
    if (group.current) {
      const t = state.clock.elapsedTime;
      group.current.rotation.z = Math.sin(t * 0.15) * 0.05;
      group.current.rotation.y = Math.cos(t * 0.1) * 0.08;
    }
  });
  return (
    <group ref={group}>
      {tools.map((tool) => (
        <Float key={tool.label} speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
          <mesh position={tool.pos}>
            <boxGeometry args={tool.size} />
            <meshStandardMaterial
              color={tool.color}
              metalness={0.9}
              roughness={0.32}
              envMapIntensity={1.1}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

/** Ground grid on graphite/charcoal — fading into the matte black. */
function Floor() {
  const grid = useMemo(() => {
    const g = new THREE.GridHelper(24, 48, PALETTE.silver, PALETTE.charcoal);
    g.material.transparent = true;
    g.material.opacity = 0.28;
    return g;
  }, []);
  return <primitive object={grid} position={[0, -2.4, 0]} />;
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
    >
      {/* neutral studio lighting for chrome — no colour cast */}
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 5, 5]} intensity={1.6} color={PALETTE.ivory} />
      <directionalLight position={[-6, 3, 4]} intensity={0.7} color={PALETTE.silver} />
      <pointLight position={[6, -3, 2]} intensity={8} color={PALETTE.silver} />
      {/* Local studio reflections for chrome — no external HDR download needed */}
      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer form="circle" intensity={4} position={[0, 5, -9]} scale={2} color={PALETTE.ivory} />
          <Lightformer intensity={2} position={[-5, 1, -1]} scale={[3, 0.8]} color={PALETTE.silver} />
          <Lightformer intensity={2} position={[5, -1, -1]} scale={[3, 0.8]} color={PALETTE.ivory} />
          <Lightformer intensity={1.2} position={[10, 3, 0]} scale={[6, 1]} color={PALETTE.silver} />
          <Lightformer intensity={1.2} position={[-10, 3, 0]} scale={[6, 1]} color={PALETTE.ivory} />
        </group>
      </Environment>

      <Centrepiece />
      <OrbitingTools />
      <Floor />

      <Stars radius={60} depth={30} count={2500} factor={4} saturation={0} fade speed={0.6} color={PALETTE.ivory} />
      <Sparkles count={90} scale={[14, 7, 6]} size={2.5} speed={0.3} opacity={0.55} color={PALETTE.silver} />
      <Rig />
    </Canvas>
  );
}
