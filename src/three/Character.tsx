import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

/**
 * Doll-style 3D avatar of Samira: big round head, large dark eyes, a smooth hijab wrapped at the neck
 * and a long abaya, seated at a desk and typing. Built from simple shapes, so it needs no model file.
 * Change these colours to customise her look.
 */
const LOOK = {
  skin: "#e6bd98",
  skinShade: "#d9a27f",
  hijab: "#d8a1b5", // dusty-pink hijab
  hijabEdge: "#cc93a8",
  hijabFold: "#c88aa0",
  cardigan: "#3a2168", // long dark-purple abaya
  glasses: "#d4b07a", // thin gold frames
  showGlasses: false, // set to true to add round glasses
  iris: "#1d1412", // large dark eyes
  lashes: "#1c120d",
  brows: "#7a4a33", // thin, soft brows
  lips: "#b4475a",
  cheeks: "#f3a3a6",
};

/** Mouse position over the whole page (not just the canvas), -1..1. */
function usePagePointer() {
  const p = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const move = (e: PointerEvent) => {
      p.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      p.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return p;
}

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

function lathe(points: [number, number][], segments = 48) {
  return new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), segments);
}

/** A capsule placed between two points: used for the arms and the hijab wrap. */
function Limb({ from, to, radius, color, scale }: { from: THREE.Vector3; to: THREE.Vector3; radius: number; color: string; scale?: [number, number, number] }) {
  const { pos, quat, len } = useMemo(() => {
    const dir = new THREE.Vector3().subVectors(to, from);
    const len = dir.length();
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    const pos = new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5);
    return { pos, quat, len };
  }, [from, to]);
  return (
    <mesh position={pos} quaternion={quat} scale={scale} castShadow>
      <capsuleGeometry args={[radius, len, 8, 16]} />
      <meshStandardMaterial color={color} roughness={0.9} />
    </mesh>
  );
}

/** A sphere reshaped into a soft, rounded face: full cheeks tapering to a gently rounded chin. */
function useFaceGeometry() {
  return useMemo(() => {
    const g = new THREE.SphereGeometry(1, 72, 54);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const t = y < 0 ? -y : 0;
      const taper = 1 - 0.18 * t * t;
      const cheek = 1 + 0.06 * Math.exp(-(((y + 0.12) / 0.4) ** 2)); // full, rounded cheeks
      p.setXYZ(i, x * 0.36 * taper * cheek, y * 0.44 * (y < 0 ? 1.02 : 1), z * 0.34 * (1 - 0.08 * t * t) * (1 + 0.04 * Math.exp(-(((y + 0.12) / 0.3) ** 2))));
    }
    g.computeVertexNormals();
    return g;
  }, []);
}

function Tube({ points, radius, color, closed = false }: { points: [number, number, number][]; radius: number; color: string; closed?: boolean }) {
  const geo = useMemo(
    () => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((q) => new THREE.Vector3(...q)), closed), 96, radius, 12, closed),
    [points, radius, closed]
  );
  return (
    <mesh geometry={geo} castShadow>
      <meshStandardMaterial color={color} roughness={0.95} />
    </mesh>
  );
}

// the rolled hijab edge around the face, peaking at the forehead (right side; mirrored for the left)
const EDGE_RIGHT: [number, number, number][] = [
  [0, 0.37, 0.33], [0.15, 0.345, 0.32], [0.25, 0.27, 0.3], [0.33, 0.12, 0.28], [0.355, -0.04, 0.26],
  [0.34, -0.2, 0.24], [0.26, -0.34, 0.22], [0.12, -0.43, 0.21], [0, -0.455, 0.2],
];
const EDGE: [number, number, number][] = [
  ...EDGE_RIGHT,
  ...EDGE_RIGHT.slice(1, -1).reverse().map(([x, y, z]) => [-x, y, z] as [number, number, number]),
];

function Eye({ side }: { side: number }) {
  return (
    <group position={[side * 0.14, -0.005, 0.39]} rotation={[0, side * 0.3, 0]}>
      {/* big, glossy dark eye with a thin white rim */}
      <mesh scale={[1, 1.12, 0.42]}>
        <sphereGeometry args={[0.088, 28, 18]} />
        <meshStandardMaterial color="#f7f3f0" roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.004, 0.012]} scale={[1, 1.1, 0.42]}>
        <sphereGeometry args={[0.078, 28, 18]} />
        <meshStandardMaterial color={LOOK.iris} roughness={0.12} metalness={0.1} />
      </mesh>
      {/* sparkles */}
      <mesh position={[side * -0.024, 0.03, 0.048]}>
        <sphereGeometry args={[0.022, 14, 10]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[side * 0.022, -0.03, 0.045]}>
        <sphereGeometry args={[0.01, 10, 8]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      {/* a few lashes at the outer corner */}
      {[0, 1, 2].map((k) => (
        <mesh key={k} position={[side * (0.08 + k * 0.006), 0.05 - k * 0.022, 0.012]} rotation={[0, 0, side * (-0.5 - k * 0.35)]}>
          <capsuleGeometry args={[0.006, 0.03, 4, 8]} />
          <meshStandardMaterial color={LOOK.lashes} />
        </mesh>
      ))}
    </group>
  );
}

function Head() {
  const head = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  const pointer = usePagePointer();
  const nextBlink = useRef(2);
  const face = useFaceGeometry();

  useFrame(({ clock }, d) => {
    const g = head.current;
    if (g) {
      const k = 1 - Math.pow(0.001, d);
      g.rotation.y += (pointer.current.x * 0.5 - g.rotation.y) * k;
      g.rotation.x += (-pointer.current.y * 0.25 + 0.06 - g.rotation.x) * k;
      g.rotation.z = Math.sin(clock.elapsedTime * 0.6) * 0.025;
    }
    const t = clock.elapsedTime;
    if (eyes.current) {
      const since = t - nextBlink.current;
      const s = since > 0 && since < 0.16 ? Math.abs(Math.cos((since / 0.16) * Math.PI)) * 0.9 + 0.1 : 1;
      eyes.current.scale.y = s;
      if (since >= 0.16) nextBlink.current = t + 2.5 + Math.random() * 3;
    }
  });

  const cloth = <meshStandardMaterial color={LOOK.hijab} roughness={0.95} />;

  return (
    <group ref={head} position={[0, 1.42, 0]} scale={[1.08, 1.06, 1.02]}>
      {/* face */}
      <mesh geometry={face} position={[0, -0.02, 0.1]} castShadow>
        <meshStandardMaterial color={LOOK.skin} roughness={0.6} />
      </mesh>

      <group ref={eyes}>
        <Eye side={-1} />
        <Eye side={1} />
      </group>

      {/* thin, soft brows */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.14, 0.135, 0.38]} rotation={[0, s * 0.3, 0]} scale={[1.1, 0.3, 1]}>
          <torusGeometry args={[0.07, 0.011, 8, 24, Math.PI * 0.7]} />
          <meshStandardMaterial color={LOOK.brows} roughness={0.8} />
        </mesh>
      ))}

      {/* tiny button nose */}
      <mesh position={[0, -0.1, 0.45]}>
        <sphereGeometry args={[0.026, 16, 12]} />
        <meshStandardMaterial color={LOOK.skinShade} roughness={0.55} />
      </mesh>

      {/* small, sweet smile */}
      <mesh position={[0, -0.175, 0.43]} rotation={[0.15, 0, Math.PI]} scale={[1, 0.75, 1]}>
        <torusGeometry args={[0.04, 0.009, 8, 24, Math.PI]} />
        <meshStandardMaterial color={LOOK.lips} roughness={0.45} />
      </mesh>

      {/* rosy cheeks */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.22, -0.1, 0.33]} rotation={[0, s * 0.6, 0]} scale={[1, 0.75, 0.25]}>
          <sphereGeometry args={[0.07, 16, 12]} />
          <meshStandardMaterial color={LOOK.cheeks} transparent opacity={0.5} roughness={1} />
        </mesh>
      ))}

      {LOOK.showGlasses && (
        <group position={[0, 0.02, 0.46]}>
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * 0.135, 0, -0.01]} rotation={[0, s * 0.2, 0]}>
              <torusGeometry args={[0.105, 0.007, 8, 48]} />
              <meshStandardMaterial color={LOOK.glasses} metalness={0.85} roughness={0.2} />
            </mesh>
          ))}
          <mesh position={[0, 0.02, 0.004]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.03, 0.006, 6, 16, Math.PI]} />
            <meshStandardMaterial color={LOOK.glasses} metalness={0.85} roughness={0.2} />
          </mesh>
        </group>
      )}

      {/* hijab: a close-fitting wrap that hugs the face */}
      <mesh position={[0, 0.04, -0.08]} scale={[1.02, 1.12, 1]} castShadow>
        <sphereGeometry args={[0.47, 48, 32]} />
        {cloth}
      </mesh>
      <Tube points={EDGE} radius={0.03} color={LOOK.hijabEdge} closed />
      {/* under-chin wrap */}
      <mesh position={[0, -0.44, 0.03]} scale={[0.86, 0.45, 0.8]}>
        <sphereGeometry args={[0.33, 32, 16]} />
        {cloth}
      </mesh>
    </group>
  );
}

export default function Character(props: JSX.IntrinsicElements["group"]) {
  const body = useRef<THREE.Group>(null);
  const hands = useRef<THREE.Group>(null);

  const torso = useMemo(
    () => lathe([[0.001, -0.2], [0.4, -0.2], [0.43, 0.15], [0.42, 0.5], [0.33, 0.72], [0.14, 0.82], [0.001, 0.83]]),
    []
  );
  // the hijab drape that covers neck, shoulders and chest
  const drape = useMemo(
    () => lathe([[0.15, 1.0], [0.2, 0.92], [0.31, 0.82], [0.4, 0.66], [0.42, 0.52]]),
    []
  );

  const arms = useMemo(
    () =>
      [-1, 1].map((s) => ({
        shoulder: v(s * 0.29, 0.64, 0),
        elbow: v(s * 0.35, 0.22, 0.2),
        hand: v(s * 0.18, 0.12, 0.62),
      })),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (body.current) body.current.scale.set(1 + Math.sin(t * 1.6) * 0.008, 1 + Math.sin(t * 1.6) * 0.012, 1);
    if (hands.current) {
      hands.current.children.forEach((h, i) => {
        h.position.y = 0.12 + Math.max(0, Math.sin(t * 9 + i * 2.1)) * 0.025;
      });
    }
  });

  return (
    <group {...props}>
      <group ref={body}>
        <mesh geometry={torso} scale={[0.68, 1, 0.52]} castShadow>
          <meshStandardMaterial color={LOOK.cardigan} roughness={0.95} />
        </mesh>
        <mesh geometry={drape} scale={[0.8, 1, 0.6]} castShadow>
          <meshStandardMaterial color={LOOK.hijab} roughness={0.95} side={THREE.DoubleSide} />
        </mesh>
        {/* scarf folds wrapped around the neck */}
        <mesh position={[0, 0.97, 0.01]} rotation={[Math.PI / 2 + 0.12, 0, 0]} scale={[1, 0.8, 1]}>
          <torusGeometry args={[0.17, 0.05, 14, 40]} />
          <meshStandardMaterial color={LOOK.hijab} roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.88, 0.02]} rotation={[Math.PI / 2 + 0.18, 0, 0.06]} scale={[1, 0.8, 1]}>
          <torusGeometry args={[0.22, 0.055, 14, 40]} />
          <meshStandardMaterial color={LOOK.hijabFold} roughness={0.95} />
        </mesh>
      </group>

      {arms.map((a, i) => (
        <group key={i}>
          <Limb from={a.shoulder} to={a.elbow} radius={0.06} color={LOOK.cardigan} />
          <Limb from={a.elbow} to={a.hand} radius={0.054} color={LOOK.cardigan} />
        </group>
      ))}
      <group ref={hands}>
        {arms.map((a, i) => (
          <mesh key={i} position={[a.hand.x, a.hand.y, a.hand.z + 0.05]} scale={[1, 0.7, 1.2]} castShadow>
            <sphereGeometry args={[0.062, 16, 12]} />
            <meshStandardMaterial color={LOOK.skin} roughness={0.65} />
          </mesh>
        ))}
      </group>

      <Head />
    </group>
  );
}
