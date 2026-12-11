"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { careers, type Career } from "@/data/careers";

// Positions use the same 800 x 800 grid as the photo: [x, y, depth].
export const SPOTS: Record<string, [number, number, number]> = {
  finance: [285, 315, 60],
  marketing: [505, 220, 20],
  coding: [390, 290, 90],
  auditing: [295, 195, 10],
  operations: [510, 320, 40],
  hr: [225, 260, -20],
  "data-analysis": [405, 165, -10],
  design: [465, 345, 130],
  "customer-support": [345, 345, 140],
};

type V = [number, number, number];
type Mat = { color: string; metal?: number; rough?: number; coat?: number };
const STEEL: Mat = { color: "#c9ccd2", metal: 1, rough: 0.28 };
const BLACK: Mat = { color: "#17181b", rough: 0.45, coat: 0.6 };
const GOLD: Mat = { color: "#d9ac45", metal: 1, rough: 0.25 };
const WHITE: Mat = { color: "#e9e7e2", rough: 0.35, coat: 0.8 };

function Surface({ color, metal = 0, rough = 0.5, coat = 0 }: Mat) {
  return <meshPhysicalMaterial color={color} metalness={metal} roughness={rough} clearcoat={coat} />;
}

function Part({ p = [0, 0, 0], r = [0, 0, 0], m, g, children }: { p?: V; r?: V; m: Mat; g?: THREE.BufferGeometry; children?: React.ReactNode }) {
  return (
    <mesh position={p} rotation={r} geometry={g}>
      {children}
      <Surface {...m} />
    </mesh>
  );
}

function Box({ size, radius = 3, ...rest }: { size: V; radius?: number; p?: V; r?: V; m: Mat }) {
  const g = useMemo(() => new RoundedBoxGeometry(size[0], size[1], size[2], 3, radius), [size[0], size[1], size[2], radius]);
  return <Part g={g} {...rest} />;
}

const extrude = (shape: THREE.Shape, depth: number) => {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 2, bevelSize: 1.5, bevelSegments: 3, curveSegments: 32 });
  g.center();
  return g;
};

function Gear() {
  const g = useMemo(() => {
    const s = new THREE.Shape();
    const teeth = 14;
    for (let i = 0; i <= teeth * 4; i++) {
      const a = (i / (teeth * 4)) * Math.PI * 2;
      const r = i % 4 < 2 ? 52 : 42;
      if (i === 0) s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else s.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    const hole = new THREE.Path();
    hole.absarc(0, 0, 17, 0, Math.PI * 2, true);
    s.holes.push(hole);
    return extrude(s, 14);
  }, []);
  return <Part g={g} m={STEEL} r={[0.2, -0.3, 0]} />;
}

function Palette() {
  const g = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-52, 0);
    s.bezierCurveTo(-52, 52, 52, 58, 55, 8);
    s.bezierCurveTo(57, -20, 18, -10, 16, -24);
    s.bezierCurveTo(14, -40, 30, -46, 4, -48);
    s.bezierCurveTo(-30, -50, -52, -30, -52, 0);
    const hole = new THREE.Path();
    hole.absarc(-26, -14, 9, 0, Math.PI * 2, true);
    s.holes.push(hole);
    return extrude(s, 6);
  }, []);
  return (
    <group rotation={[-0.25, -0.2, 0.15]}>
      <Part g={g} m={{ color: "#a8763e", rough: 0.4, coat: 0.7 }} />
      {([["#a8222f", -30, 16], ["#1f4e8c", -6, 30], ["#e3b62f", 20, 28], ["#1f6b4a", 38, 10]] as [string, number, number][]).map(([c, x, y]) => (
        <mesh key={c} position={[x, y, 7]} scale={[1, 0.85, 0.35]}>
          <sphereGeometry args={[10, 24, 16]} />
          <Surface color={c} rough={0.15} coat={1} />
        </mesh>
      ))}
    </group>
  );
}

function Model({ career }: { career: Career }) {
  const accent: Mat = { color: career.color, rough: 0.32, coat: 0.9 };
  const screen = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 160;
    const g = c.getContext("2d")!;
    g.fillStyle = "#0d1117";
    g.fillRect(0, 0, 256, 160);
    for (let i = 0; i < 11; i++) {
      g.fillStyle = ["#7ee787", "#79c0ff", "#d2a8ff", "#c9d1d9"][i % 4];
      g.fillRect(14 + (i % 3) * 14, 12 + i * 13, 50 + ((i * 47) % 130), 5);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);

  switch (career.id) {
    case "coding": // aluminium laptop
      return (<group rotation={[0.1, -0.2, 0]}>
        <Box size={[112, 7, 70]} p={[0, -32, 16]} m={STEEL} />
        <Box size={[96, 1.5, 36]} p={[0, -28, 6]} m={BLACK} radius={0.5} />
        <group position={[0, -30, -18]} rotation={[-0.18, 0, 0]}>
          <Box size={[112, 76, 5]} p={[0, 38, 0]} m={STEEL} radius={2} />
          <mesh position={[0, 38, 2.8]}><planeGeometry args={[103, 66]} /><meshBasicMaterial map={screen} toneMapped={false} /></mesh>
        </group>
      </group>);
    case "marketing": // megaphone
      return (<group rotation={[0, -0.35, 0.45]}>
        <mesh rotation={[0, 0, -Math.PI / 2]}><cylinderGeometry args={[42, 14, 78, 48, 1, true]} /><meshPhysicalMaterial color="#e9e7e2" roughness={0.3} clearcoat={0.8} side={THREE.DoubleSide} /></mesh>
        <Part m={accent} p={[39, 0, 0]} r={[0, Math.PI / 2, 0]}><torusGeometry args={[42, 4.5, 16, 48]} /></Part>
        <Part m={accent} p={[-48, 0, 0]} r={[0, 0, Math.PI / 2]}><cylinderGeometry args={[15, 15, 22, 32]} /></Part>
        <Box size={[13, 38, 14]} p={[-18, -30, 0]} r={[0, 0, -0.2]} m={BLACK} radius={5} />
      </group>);
    case "finance": // gold coins
      return (<group rotation={[0.2, 0, 0]}>
        {[[-24, 4], [24, 7]].map(([x, n]) => Array.from({ length: n }, (_, i) => (
          <group key={x + "-" + i} position={[x + Math.sin(i * 5) * 3, -34 + i * 10, Math.cos(i * 3) * 3]}>
            <Part m={GOLD}><cylinderGeometry args={[25, 25, 7, 48]} /></Part>
            <Part m={GOLD} p={[0, 3.6, 0]} r={[Math.PI / 2, 0, 0]}><torusGeometry args={[20, 1.4, 8, 48]} /></Part>
          </group>
        )))}
      </group>);
    case "data-analysis": // frosted bar chart
      return (<group rotation={[0.1, -0.5, 0]}>
        {[36, 62, 92].map((h, i) => <Box key={h} size={[22, h, 22]} p={[-30 + i * 30, -42 + h / 2, 0]} m={i === 2 ? accent : STEEL} />)}
        <Box size={[100, 7, 34]} p={[0, -46, 0]} m={BLACK} />
      </group>);
    case "operations":
      return <Gear />;
    case "auditing": // magnifying glass
      return (<group rotation={[0, -0.25, 0.7]}>
        <Part m={STEEL} p={[0, 20, 0]}><torusGeometry args={[33, 6, 20, 64]} /></Part>
        <mesh position={[0, 20, 0]} scale={[1, 1, 0.16]}><sphereGeometry args={[31, 48, 32]} /><meshPhysicalMaterial color="#d7eef5" roughness={0.02} transparent opacity={0.28} clearcoat={1} /></mesh>
        <Part m={STEEL} p={[0, -19, 0]}><cylinderGeometry args={[7, 7, 14, 32]} /></Part>
        <Part m={BLACK} p={[0, -50, 0]}><capsuleGeometry args={[8, 40, 8, 24]} /></Part>
      </group>);
    case "hr": // staff ID badge
      return (<group rotation={[0, 0.25, -0.12]}>
        <Box size={[70, 96, 5]} m={WHITE} radius={2.4} />
        <Box size={[70, 22, 1]} p={[0, 36, 3]} m={accent} radius={0.4} />
        <Part m={BLACK} p={[0, 8, 3]}><circleGeometry args={[13, 32]} /></Part>
        {[-16, -27].map((y, i) => <Box key={y} size={[i ? 34 : 48, 4.5, 1]} p={[0, y, 3]} m={BLACK} radius={0.4} />)}
        <Box size={[14, 18, 8]} p={[0, 55, 0]} m={STEEL} />
      </group>);
    case "design":
      return <Palette />;
    default: // headphones
      return (<group rotation={[0.1, -0.35, 0]}>
        <Part m={BLACK}><torusGeometry args={[42, 6, 20, 64, Math.PI]} /></Part>
        {[-42, 42].map((x) => (
          <group key={x} position={[x, -12, 0]} rotation={[0, 0, Math.PI / 2]}>
            <Part m={BLACK}><cylinderGeometry args={[23, 23, 18, 48]} /></Part>
            <Part m={STEEL} p={[0, x < 0 ? 10 : -10, 0]}><cylinderGeometry args={[17, 17, 3, 48]} /></Part>
            <Part m={{ color: "#2b2c31", rough: 0.9 }} p={[0, x < 0 ? -9 : 9, 0]} r={[Math.PI / 2, 0, 0]}><torusGeometry args={[17, 7, 16, 48]} /></Part>
          </group>
        ))}
      </group>);
  }
}

function Item({ career, index, hot, reduce, onHover, onSelect }: { career: Career; index: number; hot: boolean; reduce: boolean; onHover: (id: string | null) => void; onSelect: (c: Career) => void }) {
  const ref = useRef<THREE.Group>(null);
  const [x, y, z] = SPOTS[career.id] ?? [220 + ((index * 83) % 360), 160 + ((index * 59) % 180), 0];

  useFrame(({ clock }, dt) => {
    const g = ref.current;
    if (!g) return;
    const t = reduce ? 0 : clock.elapsedTime;
    g.position.set(x - 400, 400 - y + Math.sin(t * 0.5 + index * 2) * 4, z);
    g.rotation.y = Math.sin(t * 0.3 + index) * 0.12;
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, hot ? 1.1 : 0.92, 8, dt));
  });

  return (
    <group
      ref={ref}
      onPointerOver={(e) => { e.stopPropagation(); onHover(career.id); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { onHover(null); document.body.style.cursor = ""; }}
      onClick={(e) => { e.stopPropagation(); onSelect(career); }}
    >
      <Model career={career} />
    </group>
  );
}

// studio reflections, generated in the browser (nothing to download)
function Studio() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.75;
    return () => { scene.environment = null; env.dispose(); pmrem.dispose(); };
  }, [gl, scene]);
  return null;
}

function Fit({ children }: { children: React.ReactNode }) {
  const { camera, size } = useThree();
  useFrame(() => {
    const cam = camera as THREE.OrthographicCamera;
    if (cam.zoom !== size.width / 800) {
      cam.zoom = size.width / 800;
      cam.updateProjectionMatrix();
    }
  });
  return <group>{children}</group>;
}

export default function HeadObjects(props: { hot: string | null; reduce: boolean; active: boolean; onHover: (id: string | null) => void; onSelect: (c: Career) => void }) {
  return (
    <Canvas orthographic dpr={[1, 1.75]} camera={{ position: [0, 0, 1000], near: 1, far: 2000 }} gl={{ alpha: true }} frameloop={props.active ? "always" : "never"} style={{ touchAction: "pan-y" }}>
      <Studio />
      <directionalLight position={[-4, 6, 5]} intensity={1.6} color="#fff1dd" />
      <Fit>
        {careers.map((career, i) => (
          <Item key={career.id} career={career} index={i} hot={props.hot === career.id} reduce={props.reduce} onHover={props.onHover} onSelect={props.onSelect} />
        ))}
      </Fit>
    </Canvas>
  );
}
