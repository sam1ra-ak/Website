import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, RoundedBox } from "@react-three/drei";
import gsap from "gsap";
import Character from "../../three/Character";
import Safe3D from "../../three/Safe3D";
import { useLoading } from "../../context/LoadingProvider";
import { setCharTimeline, setAllTimeline } from "../utils/GsapScroll";
import { rig } from "./rig";

const PINK = "#f472b6";
const PURPLE = "#a78bfa";

/** Code drawn on a canvas, shown on the laptop screen facing her. */
function useScreen() {
  return useState(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 320;
    const g = c.getContext("2d")!;
    g.fillStyle = "#120a18";
    g.fillRect(0, 0, 512, 320);
    g.font = "20px monospace";
    [
      [PINK, "samira@jjay:~$ ./investigate.sh"],
      ["#c9b6d6", "[*] hashing evidence image..."],
      ["#f3e8f7", "    sha256: 9f2c…b41e  OK"],
      [PURPLE, "[*] parsing pcap capture"],
      [PINK, "[+] report ready ✓"],
    ].forEach(([col, txt], i) => {
      g.fillStyle = col;
      g.fillText(txt, 22, 44 + i * 36);
    });
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })[0];
}

/** The Framework logo: a rounded six-tooth gear with a round hole. */
const gearLogo = (() => {
  const shape = new THREE.Shape();
  const N = 240;
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2;
    const tooth = 0.5 + 0.5 * Math.tanh(3.2 * Math.cos(6 * a));
    const r = 0.82 + 0.18 * tooth;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  const hole = new THREE.Path();
  hole.absarc(0, 0, 0.46, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  return new THREE.ShapeGeometry(shape, 48);
})();

/** Desk, laptop and props that rise into view as you scroll to "What I Do". */
function Desk() {
  const ref = useRef<THREE.Group>(null);
  const screen = useScreen();
  useFrame(() => {
    if (ref.current) {
      ref.current.position.y = THREE.MathUtils.lerp(-2.6, 0, rig.desk);
      ref.current.visible = rig.desk > 0.01;
    }
  });
  return (
    <group ref={ref}>
      <RoundedBox args={[2.3, 0.1, 1.3]} radius={0.04} position={[0, 0, 0.35]} castShadow receiveShadow>
        <meshStandardMaterial color="#1c1424" roughness={0.6} />
      </RoundedBox>
      <mesh position={[0, -0.55, 1.08]}>
        <boxGeometry args={[2.2, 1.05, 0.05]} />
        <meshStandardMaterial color="#120c17" roughness={0.7} />
      </mesh>
      {/* laptop: screen faces her, the lid's glowing logo faces you */}
      <group position={[0, 0.05, 0.45]}>
        <RoundedBox args={[0.95, 0.035, 0.58]} radius={0.012} castShadow>
          <meshStandardMaterial color="#1c1b21" metalness={0.6} roughness={0.32} />
        </RoundedBox>
        <group position={[0, 0.02, 0.28]} rotation={[0.28, 0, 0]}>
          <RoundedBox args={[0.95, 0.6, 0.025]} radius={0.012} position={[0, 0.3, 0]} castShadow>
            <meshStandardMaterial color="#1c1b21" metalness={0.6} roughness={0.32} />
          </RoundedBox>
          {/* Framework gear logo on the lid */}
          <mesh geometry={gearLogo} position={[0, 0.33, 0.0135]} scale={0.075}>
            <meshBasicMaterial color="#f7eef6" toneMapped={false} />
          </mesh>
          <mesh position={[0, 0.3, -0.015]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[0.86, 0.52]} />
            <meshBasicMaterial map={screen} toneMapped={false} />
          </mesh>
        </group>
      </group>
      {/* tumbler with lid, straw and handle */}
      <group position={[-0.82, 0.05, 0.6]}>
        <mesh position={[0, 0.22, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.075, 0.42, 40]} />
          <meshStandardMaterial color="#16151a" roughness={0.3} metalness={0.4} />
        </mesh>
        <mesh position={[0, 0.06, 0]}>
          <cylinderGeometry args={[0.079, 0.075, 0.07, 40]} />
          <meshStandardMaterial color="#26242c" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.455, 0]} castShadow>
          <cylinderGeometry args={[0.104, 0.104, 0.05, 40]} />
          <meshStandardMaterial color="#1f1e24" roughness={0.35} metalness={0.3} />
        </mesh>
        <mesh position={[0.025, 0.56, 0]} rotation={[0, 0, -0.18]}>
          <cylinderGeometry args={[0.012, 0.012, 0.22, 12]} />
          <meshStandardMaterial color={PINK} roughness={0.4} />
        </mesh>
        <mesh position={[0.1, 0.27, 0]} rotation={[0, 0, -Math.PI / 2]} scale={[1, 0.7, 1]}>
          <torusGeometry args={[0.09, 0.018, 10, 24, Math.PI]} />
          <meshStandardMaterial color="#1f1e24" roughness={0.35} metalness={0.3} />
        </mesh>
      </group>
      {/* books */}
      {[PINK, PURPLE, "#f9a8d4"].map((col, i) => (
        <mesh key={col} position={[0.82, 0.1 + i * 0.09, 0.25]} rotation={[0, 0.3 + i * 0.12, 0]} castShadow>
          <boxGeometry args={[0.5, 0.08, 0.36]} />
          <meshStandardMaterial color={col} roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

/** Applies the scroll-driven values to the camera and the character every frame. */
function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const { camera } = useThree();
  const look = useRef(new THREE.Vector3());
  useFrame(() => {
    camera.position.set(0, rig.camY, rig.camZ);
    look.current.set(0, rig.lookY, 0);
    camera.lookAt(look.current);
    if (group.current) {
      group.current.rotation.y = rig.rotY;
      group.current.rotation.x = rig.rotX;
    }
  });
  return <group ref={group}>{children}</group>;
}

function Lights() {
  const amb = useRef<THREE.AmbientLight>(null);
  const key = useRef<THREE.DirectionalLight>(null);
  useFrame(() => {
    if (amb.current) amb.current.intensity = 0.15 + rig.lights * 0.55;
    if (key.current) key.current.intensity = 0.3 + rig.lights * 1.5;
  });
  return (
    <>
      <ambientLight ref={amb} />
      <directionalLight ref={key} position={[3, 5, 5]} castShadow />
      <pointLight position={[-3, 2.5, 2]} color={PINK} intensity={14} distance={10} />
      <pointLight position={[3, 1.5, -1]} color={PURPLE} intensity={12} distance={10} />
      <pointLight position={[0, 1.2, 1.2]} color="#ffe4f1" intensity={3} distance={4} />
    </>
  );
}

const Scene = () => {
  const modelRef = useRef<HTMLDivElement>(null);
  const { setLoading } = useLoading();

  useEffect(() => {
    // The avatar is built from code, so it is ready at once: count the loader up to 100%.
    let percent = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const tick = setInterval(() => {
      percent = Math.min(100, percent + 2 + Math.round(Math.random() * 4));
      setLoading(percent);
      if (percent >= 100) {
        clearInterval(tick);
        modelRef.current?.classList.add("character-loaded");
        timers.push(setTimeout(() => gsap.to(rig, { lights: 1, duration: 2, ease: "power2.out" }), 2500));
      }
    }, 40);
    setCharTimeline();
    setAllTimeline();
    return () => {
      clearInterval(tick);
      timers.forEach(clearTimeout);
    };
  }, [setLoading]);

  return (
    <div className="character-container">
      <div className="character-model" ref={modelRef}>
        <div className="character-rim"></div>
        <Safe3D>
          <Canvas shadows dpr={[1, 2]} camera={{ fov: 30, position: [0, rig.camY, rig.camZ] }} gl={{ antialias: true, alpha: true }}>
            <Lights />
            <Rig>
              <Character position={[0, -0.06, -0.55]} />
              <Desk />
            </Rig>
            <ContactShadows position={[0, -1.1, 0]} opacity={0.4} scale={8} blur={2.4} far={3} />
          </Canvas>
        </Safe3D>
      </div>
    </div>
  );
};

export default Scene;
