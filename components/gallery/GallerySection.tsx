"use client";

import { useEffect, useRef, useState } from "react";
import { careers, type Career } from "@/data/careers";
import { CareerArt } from "../shared/careerArt";
import CareerModal from "../shared/CareerModal";
import "./gallery.css";

// Cards float on an endless field. Positions are written straight to the page
// each frame, so React doesn't re-render while you drag.
const COLS = 6;
const ROWS = 3;
const SLOTS = Array.from({ length: COLS * ROWS }, (_, i) => ({
  career: careers[i % careers.length],
  col: i % COLS,
  row: Math.floor(i / COLS),
  jx: Math.sin(i * 12.9) * 0.1,
  jy: Math.sin(i * 7.3) * 0.08 + (i % 2 ? 0.14 : -0.14),
  size: 0.9 + ((i * 7) % 5) * 0.045,
}));

const wrap = (v: number, size: number) => ((((v + size / 2) % size) + size) % size) - size / 2;

export default function GallerySection() {
  const [selected, setSelected] = useState<Career | null>(null);
  const [popped, setPopped] = useState<number | null>(null); // tap or keyboard
  const stage = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  const field = useRef({ x: 0, y: 0, vx: 0, vy: 0, goal: null as null | { x: number; y: number }, down: false, moved: false, hover: false, held: false, sx: 0, sy: 0, px: 0, py: 0, t: 0, w: 1, h: 1, sw: 1, sh: 1 });

  field.current.held = popped !== null || selected !== null;

  useEffect(() => {
    const el = stage.current!;
    const f = field.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = 0;

    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const cw = Math.min(210, Math.max(140, w * 0.15));
      const ch = cw * 1.2;
      el.style.setProperty("--cw", cw + "px");
      el.style.setProperty("--ch", ch + "px");
      // the field is always bigger than the screen, so cards wrap out of sight
      f.sw = Math.max(cw * 1.4, (w + cw * 1.4) / COLS);
      f.sh = Math.max(ch * 1.2, (h + ch * 1.4) / ROWS);
      f.w = f.sw * COLS;
      f.h = f.sh * ROWS;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);

    const draw = (now: number) => {
      const dt = Math.min((now - (last || now)) / 1000, 0.05);
      last = now;
      if (!f.down) {
        if (f.goal) {
          const k = reduce ? 1 : 1 - Math.exp(-9 * dt);
          f.x += (f.goal.x - f.x) * k;
          f.y += (f.goal.y - f.y) * k;
          if (Math.hypot(f.goal.x - f.x, f.goal.y - f.y) < 0.5) f.goal = null;
        } else {
          f.x += f.vx * dt;
          f.y += f.vy * dt;
          f.vx *= Math.exp(-1.8 * dt);
          f.vy *= Math.exp(-1.8 * dt);
          if (!reduce && !f.hover && !f.held) {
            f.x -= 14 * dt; // gentle drift
            f.y -= 4 * dt;
          }
        }
      }
      SLOTS.forEach((s, i) => {
        const item = items.current[i];
        if (!item) return;
        const still = reduce || item.matches(".is-popped, :hover");
        const x = wrap((s.col + 0.5 + s.jx) * f.sw + f.x, f.w);
        const y = wrap((s.row + 0.5 + s.jy) * f.sh + f.y, f.h) + (still ? 0 : Math.sin(now / 1400 + i * 2.1) * 7);
        // near the top or bottom edge, pop inwards so the card isn't cut off
        const edge = f.h / ROWS;
        const half = el.clientHeight / 2;
        if (!item.matches(".is-popped, :hover")) item.style.setProperty("--oy", y < edge - half ? "0%" : y > half - edge ? "100%" : "50%");
        item.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      });
      raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (entry.isIntersecting) raf = requestAnimationFrame(draw);
    });
    io.observe(el);

    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      Object.assign(f, { down: true, moved: false, vx: 0, vy: 0, goal: null, sx: e.clientX, sy: e.clientY, px: e.clientX, py: e.clientY, t: e.timeStamp });
    };
    const move = (e: PointerEvent) => {
      if (!f.down) return;
      if (!f.moved) {
        if (Math.hypot(e.clientX - f.sx, e.clientY - f.sy) < 7) return;
        f.moved = true;
        el.setPointerCapture(e.pointerId);
        el.classList.add("is-dragging");
        setPopped(null);
      }
      const dt = Math.max((e.timeStamp - f.t) / 1000, 0.008);
      const dx = e.clientX - f.px;
      const dy = e.pointerType === "touch" ? 0 : e.clientY - f.py; // up/down swipes scroll the page
      f.x += dx;
      f.y += dy;
      f.vx = f.vx * 0.4 + (dx / dt) * 0.6;
      f.vy = f.vy * 0.4 + (dy / dt) * 0.6;
      Object.assign(f, { px: e.clientX, py: e.clientY, t: e.timeStamp });
    };
    const up = (e: PointerEvent) => {
      if (!f.down) return;
      f.down = false;
      el.classList.remove("is-dragging");
      if (reduce || e.timeStamp - f.t > 90) f.vx = f.vy = 0;
      const speed = Math.hypot(f.vx, f.vy);
      if (speed > 2600) { f.vx *= 2600 / speed; f.vy *= 2600 / speed; }
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  // bring a card to the middle (keyboard focus)
  const centre = (i: number) => {
    const f = field.current;
    const s = SLOTS[i];
    f.vx = f.vy = 0;
    f.goal = {
      x: f.x - wrap((s.col + 0.5 + s.jx) * f.sw + f.x, f.w),
      y: f.y - wrap((s.row + 0.5 + s.jy) * f.sh + f.y, f.h),
    };
  };

  return (
    <section className="cw" id="gallery" aria-labelledby="gallery-title">
      <header className="cw-head">
        <h2 id="gallery-title">Explore every career</h2>
        <p>Drag to move through them. Throw them if you like.</p>
      </header>

      <div
        ref={stage}
        className="cw-stage"
        onKeyDown={(e) => {
          const d = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
          if (e.key === "Escape") setPopped(null);
          if (!d) return;
          e.preventDefault();
          const f = field.current;
          f.vx = f.vy = 0;
          f.goal = { x: (f.goal?.x ?? f.x) + d[0] * f.sw, y: (f.goal?.y ?? f.y) + d[1] * f.sh };
        }}
        onPointerDown={(e) => { if (e.target === e.currentTarget) setPopped(null); }}
      >
        {SLOTS.map((s, i) => {
          const copy = i >= careers.length;
          return (
            <div
              key={i}
              ref={(node) => { items.current[i] = node; }}
              className={`cw-item ${popped === i ? "is-popped" : ""}`}
              style={{ "--c": s.career.color, "--s": s.size } as React.CSSProperties}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") field.current.hover = true; }}
              // only a real mouse movement un-pops a card, not a card drifting under the cursor
              onPointerMove={(e) => { if (e.pointerType === "mouse" && popped !== null) setPopped(null); }}
              onPointerLeave={(e) => { if (e.pointerType === "mouse") field.current.hover = false; }}
            >
              <button
                className="cw-card"
                tabIndex={copy ? -1 : 0}
                aria-hidden={copy}
                onPointerDown={(e) => { e.currentTarget.dataset.pointer = e.pointerType; }}
                onFocus={(e) => {
                  stage.current!.scrollLeft = stage.current!.scrollTop = 0;
                  if (e.currentTarget.matches(":focus-visible")) { setPopped(i); centre(i); }
                }}
                onBlur={() => setPopped((p) => (p === i ? null : p))}
                onClick={(e) => {
                  const keyboard = e.detail === 0;
                  if (!keyboard && field.current.moved) return;
                  // on touch screens the first tap pops the card, the second opens it
                  if (!keyboard && e.currentTarget.dataset.pointer === "touch" && popped !== i) {
                    setPopped(i);
                    centre(i);
                    return;
                  }
                  setSelected(s.career);
                }}
              >
                <span className="cw-art"><CareerArt icon={s.career.icon} size={52} /></span>
                <span className="cw-name">{s.career.name}</span>
                <span className="cw-cat">{s.career.category}</span>
                <span className="cw-desc">{s.career.shortDescription}</span>
              </button>
            </div>
          );
        })}
      </div>

      <p className="cw-all"><a href="/careers">View all careers as a list</a></p>
      <CareerModal career={selected} onClose={() => { setSelected(null); setPopped(null); field.current.hover = false; }} />
    </section>
  );
}
