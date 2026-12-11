"use client";

import { useEffect, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { careers, type Career } from "@/data/careers";
import { ART } from "../shared/careerArt";

// Lighting is painted into textures instead of using many real lights, and every
// surface has its own depth, so nothing flickers and phones can keep up.
const SPACING = 2.4;
const FIRST = -4.5;
const END = FIRST - (careers.length - 1) * SPACING;
const BACK = END - 6;
const HEIGHT = 4.6;
const EYE = 1.9;
export const WALK = Math.abs(END) - 1.5; // how far the visitor can walk

export type Look = { yaw: number; progress: number; dragged: boolean };

function canvasTexture(w: number, h: number, paint: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  paint(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function paintFrame(career: Career) {
  return canvasTexture(768, 1008, (g) => {
    g.fillStyle = "#f7f7f5";
    g.fillRect(0, 0, 768, 1008);
    g.fillStyle = career.color;
    g.fillRect(64, 64, 96, 12);
    g.save();
    g.translate(192, 170);
    g.scale(16, 16);
    g.strokeStyle = "#101012";
    g.lineWidth = 0.8;
    g.lineCap = g.lineJoin = "round";
    g.stroke(new Path2D(ART[career.icon] ?? ART.code));
    g.restore();
    g.fillStyle = "#101012";
    let size = 92;
    do { g.font = `800 ${size--}px "Syne Variable", system-ui, sans-serif`; } while (g.measureText(career.name).width > 640);
    g.fillText(career.name, 64, 810);
    g.fillRect(64, 850, 640, 2);
    g.fillStyle = "#55555c";
    g.font = '500 36px "DM Sans Variable", system-ui, sans-serif';
    g.fillText(career.category, 64, 912);
  });
}

function useRoomTextures() {
  return useMemo(() => {
    const glow = canvasTexture(256, 256, (g) => {
      const grad = g.createRadialGradient(128, 70, 0, 128, 128, 128);
      grad.addColorStop(0, "rgba(220,232,255,0.34)");
      grad.addColorStop(1, "rgba(220,232,255,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 256, 256);
    });
    // blurred lights seen through the smoked glass
    const city = canvasTexture(2048, 512, (g) => {
      g.fillStyle = "#0b0d12";
      g.fillRect(0, 0, 2048, 512);
      for (let i = 0; i < 260; i++) {
        const x = (i * 761) % 2048;
        const y = 170 + ((i * 389) % 300);
        const r = 5 + ((i * 53) % 18);
        const grad = g.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, ["rgba(255,196,120,0.9)", "rgba(140,180,255,0.85)", "rgba(255,255,255,0.75)"][i % 3]);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = grad;
        g.fillRect(x - r, y - r, r * 2, r * 2);
      }
    });
    const sheen = canvasTexture(256, 256, (g) => {
      const grad = g.createLinearGradient(0, 0, 256, 180);
      grad.addColorStop(0.2, "rgba(255,255,255,0)");
      grad.addColorStop(0.45, "rgba(190,205,235,0.09)");
      grad.addColorStop(0.6, "rgba(255,255,255,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 256, 256);
    });
    sheen.wrapS = THREE.RepeatWrapping;
    sheen.repeat.set(6, 1);
    const sign = canvasTexture(1024, 256, (g) => {
      g.fillStyle = "#f7f7f5";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.font = '800 100px "Syne Variable", system-ui, sans-serif';
      g.fillText("TRYDAY", 512, 132);
    });
    return { glow, city, sheen, sign };
  }, []);
}

function Frame({ career, position, yaw, active, onSelect, look }: { career: Career; position: [number, number, number]; yaw: number; active: boolean; onSelect: (c: Career) => void; look: React.RefObject<Look> }) {
  const [hover, setHover] = useState(false);
  const art = useMemo(() => paintFrame(career), [career]);
  const lit = hover || active;

  return (
    <>
      <group position={position} rotation={[0, yaw, 0]}>
        <mesh
          onClick={(e) => { e.stopPropagation(); if (!look.current.dragged) onSelect(career); }}
          onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = "pointer"; }}
          onPointerOut={() => { setHover(false); document.body.style.cursor = ""; }}
        >
          <boxGeometry args={[1.76, 2.29, 0.08]} />
          <meshBasicMaterial color={lit ? career.color : "#3a3c44"} />
        </mesh>
        <mesh position={[0, 0, 0.055]} raycast={() => null}>
          <planeGeometry args={[1.7, 2.23]} />
          <meshBasicMaterial map={art} />
        </mesh>
      </group>
      {/* reflection in the polished floor */}
      <group position={[position[0], -position[1], position[2]]} rotation={[0, yaw, 0]} scale={[1, -1, 1]}>
        <mesh position={[0, 0, 0.055]} raycast={() => null}>
          <planeGeometry args={[1.7, 2.23]} />
          <meshBasicMaterial map={art} />
        </mesh>
      </group>
    </>
  );
}

function Room({ half, selected, onSelect, look }: { half: number; selected: Career | null; onSelect: (c: Career) => void; look: React.RefObject<Look> }) {
  const tex = useRoomTextures();
  const length = Math.abs(BACK);
  const mid = BACK / 2;
  const posts = Math.ceil(length / 3);

  return (
    <group>
      {/* polished floor: slightly see-through so the mirrored frames show */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, mid]} raycast={() => null}>
        <planeGeometry args={[half * 2, length]} />
        <meshBasicMaterial color="#07080b" transparent opacity={0.84} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, HEIGHT, mid]}>
        <planeGeometry args={[half * 2, length]} />
        <meshBasicMaterial color="#090a0d" />
      </mesh>

      {[-1, 1].map((s) => (
        <group key={s}>
          {/* city lights beyond the glass */}
          <mesh position={[s * (half + 2.5), HEIGHT / 2, mid]} rotation={[0, -s * Math.PI / 2, 0]}>
            <planeGeometry args={[length + 6, HEIGHT + 2]} />
            <meshBasicMaterial map={tex.city} />
          </mesh>
          {/* smoked glass wall */}
          <mesh position={[s * half, HEIGHT / 2, mid]} rotation={[0, -s * Math.PI / 2, 0]} raycast={() => null}>
            <planeGeometry args={[length, HEIGHT]} />
            <meshBasicMaterial color="#05060a" transparent opacity={0.72} depthWrite={false} />
          </mesh>
          <mesh position={[s * (half - 0.005), HEIGHT / 2, mid]} rotation={[0, -s * Math.PI / 2, 0]} raycast={() => null}>
            <planeGeometry args={[length, HEIGHT]} />
            <meshBasicMaterial map={tex.sheen} transparent depthWrite={false} />
          </mesh>
          {/* light strips and glass joints */}
          {[0.025, HEIGHT - 0.025].map((y) => (
            <mesh key={y} position={[s * (half - 0.03), y, mid]}>
              <boxGeometry args={[0.025, 0.025, length]} />
              <meshBasicMaterial color="#cfe0ff" />
            </mesh>
          ))}
          {Array.from({ length: posts }, (_, i) => (
            <mesh key={i} position={[s * (half - 0.02), HEIGHT / 2, -i * 3 - 0.8]}>
              <boxGeometry args={[0.02, HEIGHT, 0.03]} />
              <meshBasicMaterial color="#30333d" />
            </mesh>
          ))}
        </group>
      ))}

      <mesh position={[0, HEIGHT / 2, BACK]}>
        <planeGeometry args={[half * 2, HEIGHT]} />
        <meshBasicMaterial color="#0b0c11" />
      </mesh>
      <mesh position={[0, 2.4, BACK + 0.02]}>
        <planeGeometry args={[3.6, 0.9]} />
        <meshBasicMaterial map={tex.sign} transparent />
      </mesh>

      {/* thin ceiling light bars */}
      {Array.from({ length: Math.ceil(length / 4) }, (_, i) => (
        <mesh key={i} position={[0, HEIGHT - 0.02, -2 - i * 4]}>
          <boxGeometry args={[1.5, 0.02, 0.06]} />
          <meshBasicMaterial color="#e9f0ff" />
        </mesh>
      ))}

      {careers.map((career, i) => {
        const side = i % 2 === 0 ? -1 : 1;
        const z = FIRST - i * SPACING;
        const yaw = -side * (Math.PI / 2 - 0.3);
        return (
          <group key={career.id}>
            <mesh position={[side * (half - 0.04), 2.4, z]} rotation={[0, -side * Math.PI / 2, 0]} raycast={() => null}>
              <planeGeometry args={[3, 4.2]} />
              <meshBasicMaterial map={tex.glow} transparent depthWrite={false} />
            </mesh>
            <Frame career={career} position={[side * (half - 0.34), EYE, z]} yaw={yaw} active={selected?.id === career.id} onSelect={onSelect} look={look} />
          </group>
        );
      })}
    </group>
  );
}

function Entrance({ half, open }: { half: number; open: boolean }) {
  const [left, right] = [useMemo(() => new THREE.Group(), []), useMemo(() => new THREE.Group(), [])];
  useFrame((_, dt) => {
    left.rotation.y = THREE.MathUtils.damp(left.rotation.y, open ? 1.75 : 0, 3, dt);
    right.rotation.y = -left.rotation.y;
  });
  const door = 1.3;
  const side = Math.max(half - door, 0) + 6;

  return (
    <group>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (door + side / 2), HEIGHT / 2 + 1, 0]}>
          <boxGeometry args={[side, HEIGHT + 2, 0.2]} />
          <meshBasicMaterial color="#0a0b0f" />
        </mesh>
      ))}
      <mesh position={[0, 4.8, 0]}>
        <boxGeometry args={[door * 2, 3.2, 0.2]} />
        <meshBasicMaterial color="#0a0b0f" />
      </mesh>
      {[[left, -1], [right, 1]].map(([group, s]: any) => (
        <primitive key={s} object={group} position={[s * door, 0, 0.02]}>
          <mesh position={[-s * door / 2, 1.6, 0]}>
            <boxGeometry args={[door - 0.02, 3.2, 0.08]} />
            <meshBasicMaterial color="#1a1d26" />
          </mesh>
          <mesh position={[-s * door / 2, 1.9, 0.05]}>
            <planeGeometry args={[door - 0.4, 2]} />
            <meshBasicMaterial color="#8fa6d6" transparent opacity={0.14} />
          </mesh>
          <mesh position={[-s * (door - 0.15), 1.4, 0.08]}>
            <boxGeometry args={[0.05, 0.5, 0.05]} />
            <meshBasicMaterial color="#e9f0ff" />
          </mesh>
        </primitive>
      ))}
    </group>
  );
}

function Rig({ inside, selected, half, look, reduce }: { inside: boolean; selected: Career | null; half: number; look: React.RefObject<Look>; reduce: boolean }) {
  const { camera, size } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  const rot = useMemo(() => ({ yaw: 0 }), []);

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov = size.width < size.height ? 74 : 60;
    cam.updateProjectionMatrix();
    camera.position.set(0, EYE, 6);
  }, [camera, size.width, size.height]);

  useFrame((_, dt) => {
    let yaw = inside ? look.current.yaw : 0;
    if (selected) {
      const i = careers.findIndex((c) => c.id === selected.id);
      const side = i % 2 === 0 ? -1 : 1;
      yaw = -side * (Math.PI / 2 - 0.3);
      const normal = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
      const rightward = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
      const narrow = size.width < 700;
      target.set(side * (half - 0.34), EYE - (narrow ? 0.75 : 0), FIRST - i * SPACING)
        .addScaledVector(normal, narrow ? 3 : 2.6)
        .addScaledVector(rightward, narrow ? 0 : 0.85);
    } else {
      target.set(0, EYE, inside ? 1 - look.current.progress * WALK : 6);
    }
    const k = reduce ? 100 : 4;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, target.x, k, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, target.y, k, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, target.z, k, dt);
    rot.yaw = THREE.MathUtils.damp(rot.yaw, yaw, k, dt);
    camera.rotation.set(0, rot.yaw, 0);
  });
  return null;
}

function Scene(props: Omit<Parameters<typeof ShowroomCanvas>[0], "active">) {
  const { size } = useThree();
  const half = size.width < size.height ? 2.3 : 3.7;
  return (
    <>
      <Rig inside={props.inside} selected={props.selected} half={half} look={props.look} reduce={props.reduce} />
      <Entrance half={half} open={props.inside} />
      <Room half={half} selected={props.selected} onSelect={props.onSelect} look={props.look} />
    </>
  );
}

export function ShowroomCanvas(props: { inside: boolean; selected: Career | null; onSelect: (c: Career) => void; look: React.RefObject<Look>; reduce: boolean; active: boolean }) {
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => {
    Promise.all([
      document.fonts.load('800 50px "Syne Variable"'),
      document.fonts.load('500 26px "DM Sans Variable"'),
    ]).finally(() => setFontsReady(true));
  }, []);

  return (
    <Canvas flat dpr={[1, 1.75]} camera={{ position: [0, EYE, 6], fov: 60 }} frameloop={props.active ? "always" : "never"} style={{ background: "#06070a", touchAction: "pan-y" }}>
      {fontsReady && <Scene {...props} />}
    </Canvas>
  );
}
