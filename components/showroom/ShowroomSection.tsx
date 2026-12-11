"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp, LogIn } from "lucide-react";
import { ShowroomCanvas, type Look } from "./ShowroomCanvas";
import { careers, type Career } from "@/data/careers";
import "./showroom.css";

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export default function ShowroomSection() {
  const [inside, setInside] = useState(false);
  const [selected, setSelected] = useState<Career | null>(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(false);
  const [reduce, setReduce] = useState(false);
  const section = useRef<HTMLElement>(null);
  const look = useRef<Look>({ yaw: 0, progress: 0, dragged: false });

  const walk = (to: number) => {
    look.current.progress = clamp(to, 0, 1);
    setProgress(look.current.progress);
  };

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting));
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  // Line the room up with the screen once the visitor has entered.
  useEffect(() => {
    if (!inside) return;
    const timer = setTimeout(() => {
      const top = section.current!.getBoundingClientRect().top + window.scrollY - 67;
      window.scrollTo({ top, behavior: "smooth" });
    }, 100);
    return () => clearTimeout(timer);
  }, [inside]);

  // The wheel walks you forward. At either end of the room the page scrolls as usual.
  useEffect(() => {
    const el = section.current!;
    const wheel = (e: WheelEvent) => {
      if (!inside || selected || e.ctrlKey) return;
      const box = el.getBoundingClientRect();
      const seen = Math.min(box.bottom, window.innerHeight) - Math.max(box.top, 0);
      if (seen < Math.min(box.height, window.innerHeight) * 0.7) return;
      const p = look.current.progress;
      if ((e.deltaY < 0 && p <= 0) || (e.deltaY > 0 && p >= 1)) return;
      e.preventDefault();
      walk(p + e.deltaY * (e.deltaMode === 1 ? 0.016 : 0.0005));
    };
    const key = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    el.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("keydown", key);
    return () => {
      el.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", key);
    };
  }, [inside, selected]);

  // Drag sideways to look around.
  const drag = useRef<{ x: number; yaw: number } | null>(null);

  return (
    <section className="sr-room" ref={section} id="showroom" aria-label="Walk-in showroom">
      <div
        className="sr-view"
        onPointerDown={(e) => { drag.current = { x: e.clientX, yaw: look.current.yaw }; look.current.dragged = false; }}
        onPointerMove={(e) => {
          if (!drag.current || !inside || selected) return;
          const dx = e.clientX - drag.current.x;
          if (Math.abs(dx) > 6) look.current.dragged = true;
          look.current.yaw = clamp(drag.current.yaw + dx * 0.004, -1.2, 1.2);
        }}
        onPointerUp={() => { drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
        onPointerLeave={() => { drag.current = null; }}
      >
        <ShowroomCanvas inside={inside} selected={selected} onSelect={setSelected} look={look} reduce={reduce} active={active} />
      </div>

      <a href="/careers" className="sr-skip">Skip to all careers <ArrowRight size={16} /></a>

      {!inside && (
        <div className="sr-panel sr-enter">
          <h2>Step inside the Career Showroom</h2>
          <p>Every profession is hanging on the wall. Walk up to one that catches your eye.</p>
          <button className="btn btn-primary" onClick={() => setInside(true)}><LogIn size={18} /> Enter showroom</button>
        </div>
      )}

      {inside && !selected && (
        <div className="sr-panel sr-walk">
          <button onClick={() => walk(progress - 0.14)} aria-label="Walk back"><ChevronDown size={20} /></button>
          <label>
            <span>Scroll to walk, drag to look, click a frame</span>
            <input type="range" min="0" max="1" step="0.002" value={progress} onChange={(e) => walk(Number(e.target.value))} aria-label="Position in the showroom" />
          </label>
          <button onClick={() => walk(progress + 0.14)} aria-label="Walk forward"><ChevronUp size={20} /></button>
        </div>
      )}

      {/* keyboard and screen reader access to the frames */}
      {inside && (
        <ul className="sr-keys">
          {careers.map((c) => (
            <li key={c.id}><button onClick={() => setSelected(c)}>View {c.name}</button></li>
          ))}
        </ul>
      )}

      {selected && (
        <div className="sr-panel sr-detail" role="region" aria-label={selected.name}>
          <p className="sr-cat" style={{ color: selected.color }}>{selected.category}</p>
          <h3>{selected.name}</h3>
          <p>{selected.description}</p>
          <p><strong>Try it:</strong> {selected.shortDescription}</p>
          <a className="btn btn-primary" href="#join">Try this career <ArrowRight size={18} /></a>
          <button className="btn btn-quiet" onClick={() => setSelected(null)}><ArrowLeft size={18} /> Back to room</button>
        </div>
      )}
    </section>
  );
}
