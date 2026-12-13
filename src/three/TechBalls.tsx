import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { BallCollider, Physics, RapierRigidBody, RigidBody } from "@react-three/rapier";

const SKILLS: [string, string][] = [
  ["React", "#61dafb"], ["Python", "#ffd43b"], ["C++", "#659ad2"], ["Java", "#f89820"],
  ["JavaScript", "#f7df1e"], ["Django", "#44b78b"], ["SQL", "#e38c00"], ["Linux", "#fcc624"],
  ["AWS", "#ff9900"], ["Azure", "#3a96dd"], ["Docker", "#2496ed"], ["Wireshark", "#f472b6"],
  ["Kali", "#a78bfa"], ["Power BI", "#f2c811"], ["Firebase", "#ffa000"], ["Figma", "#f24e1e"],
];

/** A sphere texture: the skill name printed twice around the "equator". */
function makeTexture(label: string, color: string) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = "#140c1a";
  g.fillRect(0, 0, 512, 256);
  g.fillStyle = color;
  g.fillRect(0, 96, 512, 64);
  g.fillStyle = "#0b0f14";
  g.font = `bold ${label.length > 7 ? 30 : 38}px system-ui, sans-serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(label, 128, 129);
  g.fillText(label, 384, 129);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const r = THREE.MathUtils.randFloatSpread;

function Ball({ texture, scale }: { texture: THREE.Texture; scale: number }) {
  const api = useRef<RapierRigidBody>(null);
  const vec = useMemo(() => new THREE.Vector3(), []);
  const start = useMemo(() => [r(20), r(20) - 20, r(10) - 6] as [number, number, number], []);
  useFrame((_, delta) => {
    const b = api.current;
    if (!b) return;
    delta = Math.min(0.1, delta);
    const p = b.translation();
    // pull every ball gently toward the centre
    b.applyImpulse(vec.set(p.x, p.y, p.z).normalize().multiplyScalar(-40 * delta * scale), true);
  });
  return (
    <RigidBody ref={api} colliders={false} linearDamping={0.75} angularDamping={0.15} friction={0.2} position={start}>
      <BallCollider args={[scale]} />
      <mesh castShadow scale={scale}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial map={texture} roughness={0.35} metalness={0.1} />
      </mesh>
    </RigidBody>
  );
}

/** An invisible ball that follows the cursor and pushes the others away. */
function Pointer() {
  const ref = useRef<RapierRigidBody>(null);
  const vec = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ pointer, viewport }) => {
    ref.current?.setNextKinematicTranslation(vec.set((pointer.x * viewport.width) / 2, (pointer.y * viewport.height) / 2, 0));
  });
  return (
    <RigidBody ref={ref} type="kinematicPosition" colliders={false} position={[100, 100, 0]}>
      <BallCollider args={[1.6]} />
    </RigidBody>
  );
}

export default function TechBalls() {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const textures = useMemo(() => SKILLS.map(([l, c]) => makeTexture(l, c)), []);
  const scales = useMemo(() => SKILLS.map((_, i) => [1.15, 1.0, 0.85][i % 3]), []);

  // Only run the physics while the section is on screen.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="balls">
      <Canvas shadows dpr={[1, 1.75]} camera={{ position: [0, 0, 20], fov: 32, near: 1, far: 100 }} gl={{ alpha: true }}>
        <ambientLight intensity={1.1} />
        <spotLight position={[20, 20, 25]} penumbra={1} angle={0.2} intensity={2.5} castShadow />
        <directionalLight position={[0, 5, -4]} intensity={2} />
        <Physics gravity={[0, 0, 0]} paused={!active}>
          <Pointer />
          {textures.map((t, i) => (
            <Ball key={i} texture={t} scale={scales[i]} />
          ))}
        </Physics>
      </Canvas>
    </div>
  );
}
