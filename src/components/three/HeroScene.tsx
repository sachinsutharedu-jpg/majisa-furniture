"use client";

/**
 * Hero 3D scene: a modular sideboard that assembles itself piece by piece,
 * follows the cursor, and "explodes" into its parts on hover / tap.
 * Built entirely from primitives + a procedural wood texture (no model files to download).
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { createContext, useContext, useEffect, useMemo, useRef, useState, type RefObject } from "react";

type Vec3 = [number, number, number];
type Anim = { explode: number; explodeTarget: number; reduced: boolean; pointer: { x: number; y: number } };
const AnimCtx = createContext<RefObject<Anim> | null>(null);

/* ---------- Procedural wood grain ---------- */
function woodTexture(base: string, grain: string, seed: number) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const g = c.getContext("2d")!;
  g.fillStyle = base;
  g.fillRect(0, 0, 512, 512);
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 160; i++) {
    const y0 = rnd() * 512, amp = 2 + rnd() * 7, freq = 0.004 + rnd() * 0.018, ph = rnd() * 10;
    g.strokeStyle = grain;
    g.globalAlpha = 0.04 + rnd() * 0.14;
    g.lineWidth = 0.5 + rnd() * 2.2;
    g.beginPath();
    for (let x = 0; x <= 512; x += 8) {
      const y = y0 + Math.sin(x * freq + ph) * amp;
      if (x === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function useMaterials() {
  return useMemo(() => {
    const walnut = woodTexture("#6e4424", "#2e1a0c", 7);
    const oak = woodTexture("#c99d6c", "#7a5431", 13);
    return {
      walnut: new THREE.MeshStandardMaterial({ map: walnut, roughness: 0.55 }),
      oak: new THREE.MeshStandardMaterial({ map: oak, roughness: 0.6 }),
      cream: new THREE.MeshStandardMaterial({ color: "#efe4d4", roughness: 0.35 }),
      brass: new THREE.MeshStandardMaterial({ color: "#c9a04a", metalness: 1, roughness: 0.28 }),
      dark: new THREE.MeshStandardMaterial({ color: "#2a211b", roughness: 0.5 }),
      clay: new THREE.MeshStandardMaterial({ color: "#d9c3a5", roughness: 0.9 }),
      leaf: new THREE.MeshStandardMaterial({ color: "#5f7a4a", roughness: 0.8 }),
      glow: new THREE.MeshStandardMaterial({ color: "#fff1d6", emissive: "#ffd9a0", emissiveIntensity: 1.6 }),
      books: ["#8b5a2b", "#c08a4b", "#5c3a1a", "#a3b18a"].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 })),
    };
  }, []);
}

/* ---------- One animated piece ---------- */
type PartProps = {
  position: Vec3;
  from: Vec3; // offset it flies in from
  delay: number;
  material: THREE.Material;
  size?: Vec3; // box
  cyl?: [number, number, number]; // radiusTop, radiusBottom, height
  sphere?: number;
  spin?: number;
};

const CENTER_Y = 0.6;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function Part({ position, from, delay, material, size, cyl, sphere, spin = 0.6 }: PartProps) {
  const ref = useRef<THREE.Mesh>(null!);
  const anim = useContext(AnimCtx)!;
  // Direction each part moves when the cabinet "explodes"
  const dir = useMemo<Vec3>(() => [position[0] * 0.35, (position[1] - CENTER_Y) * 0.6, position[2] * 1.3], [position]);

  useFrame(({ clock }) => {
    const a = anim.current;
    const t = a.reduced ? 1 : THREE.MathUtils.clamp((clock.elapsedTime - 0.3 - delay) / 0.9, 0, 1);
    const k = 1 - easeOut(t);
    const m = ref.current;
    m.visible = t > 0;
    m.position.set(
      position[0] + from[0] * k + dir[0] * a.explode,
      position[1] + from[1] * k + dir[1] * a.explode,
      position[2] + from[2] * k + dir[2] * a.explode,
    );
    m.rotation.set(spin * k, spin * k * 0.6, 0);
  });

  if (size) {
    const r = Math.min(...size) * 0.3;
    return <RoundedBox ref={ref} args={size} radius={r} smoothness={3} material={material} />;
  }
  return (
    <mesh ref={ref} material={material}>
      {cyl ? <cylinderGeometry args={[cyl[0], cyl[1], cyl[2], 32]} /> : <sphereGeometry args={[sphere ?? 0.1, 32, 32]} />}
    </mesh>
  );
}

/* ---------- The sideboard ---------- */
function Sideboard() {
  const m = useMaterials();
  const W = 2.4, D = 0.5, th = 0.04, front = 0.262;

  const slats = Array.from({ length: 12 }, (_, i) => i);
  return (
    <group position={[0, -0.05, 0]}>
      {/* legs */}
      {[[-1.05, 0.17], [1.05, 0.17], [-1.05, -0.17], [1.05, -0.17]].map(([x, z], i) => (
        <Part key={`leg${i}`} position={[x, 0.08, z]} from={[0, -1.4, 0]} delay={i * 0.05} material={m.brass} cyl={[0.022, 0.014, 0.16]} spin={0} />
      ))}
      {/* carcass */}
      <Part position={[0, 0.18, 0]} size={[W, th, D]} from={[0, -1.2, 0]} delay={0.2} material={m.walnut} />
      <Part position={[-1.18, 0.6, 0]} size={[th, 0.8, D]} from={[-1.8, 0, 0]} delay={0.35} material={m.walnut} />
      <Part position={[1.18, 0.6, 0]} size={[th, 0.8, D]} from={[1.8, 0, 0]} delay={0.4} material={m.walnut} />
      <Part position={[0, 0.6, -0.235]} size={[2.32, 0.8, 0.02]} from={[0, 0, -1.8]} delay={0.5} material={m.walnut} />
      <Part position={[-0.4, 0.6, -0.01]} size={[0.03, 0.8, 0.46]} from={[0, 1.6, 0]} delay={0.6} material={m.walnut} />
      <Part position={[0.4, 0.6, -0.01]} size={[0.03, 0.8, 0.46]} from={[0, 1.6, 0]} delay={0.65} material={m.walnut} />
      <Part position={[0, 1.025, 0]} size={[W + 0.08, 0.05, D + 0.04]} from={[0, 1.8, 0]} delay={0.8} material={m.walnut} />
      {/* open shelf */}
      <Part position={[0, 0.6, -0.01]} size={[0.77, 0.03, 0.46]} from={[0, 0, 1.6]} delay={0.9} material={m.walnut} />

      {/* drawers (left) */}
      {[0.395, 0.795].map((y, i) => (
        <group key={`dr${i}`}>
          <Part position={[-0.79, y, front]} size={[0.72, 0.38, 0.03]} from={[0, 0, 2]} delay={1 + i * 0.12} material={m.cream} />
          <Part position={[-0.79, y + 0.12, front + 0.03]} size={[0.24, 0.02, 0.025]} from={[0, 0, 2.2]} delay={1.3 + i * 0.1} material={m.brass} />
        </group>
      ))}

      {/* slatted oak door (right) */}
      {slats.map((i) => (
        <Part key={`sl${i}`} position={[0.46 + 0.03 + i * 0.06, 0.6, front]} size={[0.05, 0.77, 0.035]} from={[0, 1.4 + i * 0.06, 0.9]} delay={1.1 + i * 0.045} material={m.oak} spin={0.3} />
      ))}

      {/* shelf decor */}
      {[0, 1, 2, 3].map((i) => (
        <Part key={`bk${i}`} position={[-0.27 + i * 0.065, 0.32 + (i % 2) * 0.015, -0.03]} size={[0.05, 0.24 + (i % 2) * 0.03, 0.2]} from={[0, 1.2, 0]} delay={1.7 + i * 0.06} material={m.books[i]} spin={0.2} />
      ))}
      <Part position={[0.18, 0.72, 0]} cyl={[0.07, 0.09, 0.2]} from={[0, 1.2, 0]} delay={1.95} material={m.clay} spin={0} />

      {/* top decor: lamp + plant */}
      <Part position={[0.75, 1.2, -0.05]} cyl={[0.008, 0.008, 0.3]} from={[0, 1.5, 0]} delay={2.05} material={m.brass} spin={0} />
      <Part position={[0.75, 1.05 + 0.02, -0.05]} cyl={[0.09, 0.1, 0.03]} from={[0, 1.5, 0]} delay={2.0} material={m.brass} spin={0} />
      <Part position={[0.75, 1.42, -0.05]} sphere={0.13} from={[0, 1.6, 0]} delay={2.15} material={m.glow} spin={0} />
      <Part position={[-0.75, 1.17, -0.02]} cyl={[0.1, 0.08, 0.24]} from={[0, 1.5, 0]} delay={2.1} material={m.clay} spin={0} />
      <Part position={[-0.75, 1.42, -0.02]} sphere={0.17} from={[0, 1.7, 0]} delay={2.25} material={m.leaf} spin={0} />
    </group>
  );
}

/* ---------- Cursor-follow + explode easing ---------- */
function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null!);
  const anim = useContext(AnimCtx)!;
  const camera = useThree((s) => s.camera);
  const { width, height } = useThree((s) => s.size);
  // Pick the camera distance so the whole sideboard (≈3.1 units wide incl. sway) fits the canvas width
  useEffect(() => {
    if (!width || !height) return;
    const halfFov = THREE.MathUtils.degToRad(15); // fov 30
    const dist = Math.max(4.8, 1.55 / (Math.tan(halfFov) * (width / height)));
    camera.position.set(0, 1.25 + dist * 0.06, dist);
    camera.lookAt(0, 0.62, 0);
  }, [camera, width, height]);

  useFrame(({ clock }, dt) => {
    const a = anim.current;
    a.explode = THREE.MathUtils.damp(a.explode, a.explodeTarget, 4, dt);
    const idle = a.reduced ? 0 : Math.sin(clock.elapsedTime * 0.3) * 0.12;
    const g = group.current;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.42 + a.pointer.x * 0.4 + idle, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, 0.04 + a.pointer.y * 0.08, 3, dt);
  });

  return (
    <group
      ref={group}
      onPointerEnter={() => (anim.current.explodeTarget = 1)}
      onPointerLeave={() => (anim.current.explodeTarget = 0)}
      onClick={() => (anim.current.explodeTarget = anim.current.explodeTarget ? 0 : 1)}
    >
      {children}
    </group>
  );
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const anim = useRef<Anim>({ explode: 0, explodeTarget: 0, reduced: false, pointer: { x: 0, y: 0 } });

  useEffect(() => {
    anim.current.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onMove = (e: PointerEvent) => {
      anim.current.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      anim.current.pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    // Stop rendering when the hero is scrolled out of view (saves battery)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (wrap.current) io.observe(wrap.current);
    return () => {
      window.removeEventListener("pointermove", onMove);
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrap} className="fade-edges h-full w-full">
      <AnimCtx.Provider value={anim}>
        <Canvas
          frameloop={visible ? "always" : "never"}
          dpr={[1, 1.75]}
          camera={{ position: [0, 1.6, 5.7], fov: 30 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.35} />
          <directionalLight position={[3, 5, 4]} intensity={1.6} color="#fff4e6" />
          <pointLight position={[0.75, 1.42, 0.2]} intensity={0.6} distance={2} color="#ffcf8a" />
          <Environment resolution={256}>
            <Lightformer intensity={2} position={[0, 4, 2]} scale={[6, 2, 1]} rotation-x={Math.PI / 2} />
            <Lightformer intensity={1.4} position={[-4, 1, 2]} scale={[2, 4, 1]} rotation-y={Math.PI / 2} color="#ffe2bd" />
            <Lightformer intensity={0.8} position={[4, 1, -1]} scale={[2, 4, 1]} rotation-y={-Math.PI / 2} />
          </Environment>
          <Rig>
            <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.25} floatingRange={[-0.03, 0.03]}>
              <Sideboard />
            </Float>
          </Rig>
          <ContactShadows position={[0, -0.06, 0]} opacity={0.45} scale={4.2} blur={2.4} far={1.6} color="#3b2414" />
        </Canvas>
      </AnimCtx.Provider>
    </div>
  );
}
