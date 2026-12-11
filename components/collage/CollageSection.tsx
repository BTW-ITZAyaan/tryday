"use client";

import { useEffect, useRef, useState } from "react";
import { careers, type Career } from "@/data/careers";
import CareerModal from "../shared/CareerModal";
import HeadObjects, { SPOTS } from "./HeadObjects";
import { CUT_Y, PHOTO, loadPortrait, type Portrait } from "./portrait";
import "./collage.css";

// Where each paper tag sits on the 800 x 800 grid.
const TAGS: Record<string, [number, number]> = {
  hr: [85, 130], auditing: [235, 62], "data-analysis": [440, 50], marketing: [665, 110],
  finance: [80, 300], operations: [715, 265], "customer-support": [95, 460],
  design: [700, 420], coding: [680, 570],
};

export default function CollageSection() {
  const [selected, setSelected] = useState<Career | null>(null);
  const [hot, setHot] = useState<string | null>(null);
  const [active, setActive] = useState(false);
  const [reduce, setReduce] = useState(false);
  const [face, setFace] = useState<Portrait | null>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    io.observe(stage.current!);
    loadPortrait().then(setFace);
    return () => io.disconnect();
  }, []);

  return (
    <section className={`ic ${active ? "is-live" : ""}`} id="collage" aria-labelledby="collage-title">
      <header className="ic-head">
        <h2 id="collage-title">What&apos;s on your mind?</h2>
        <p>A head full of careers. Choose an object or a label.</p>
      </header>

      <div className="ic-stage" ref={stage}>
        <div className="ic-art">
          {/* behind the objects: the open inside of the head */}
          <svg viewBox="0 0 800 800" aria-hidden="true">
            <defs>
              <radialGradient id="ic-inside" cx="50%" cy="65%" r="60%">
                <stop offset="0" stopColor="#0d0705" />
                <stop offset="1" stopColor="#4a2c1f" />
              </radialGradient>
            </defs>
            {face && <ellipse cx="400" cy={CUT_Y} rx={(face.right - face.left) / 2} ry="42" fill="url(#ic-inside)" />}
            {/* the top of the head, hinged open */}
            {face && (
              <g transform={`rotate(48 ${face.right} ${CUT_Y})`}>
                <clipPath id="ic-lid"><rect x="0" y="0" width="800" height={CUT_Y} /></clipPath>
                <image href={face.src} x={face.x} y={face.y} width={face.width} height={face.height} clipPath="url(#ic-lid)" />
                <ellipse cx="400" cy={CUT_Y} rx={(face.right - face.left) / 2} ry="12" fill="#3a2118" />
              </g>
            )}
          </svg>

          <div className="ic-objects">
            <HeadObjects hot={hot} reduce={reduce} active={active} onHover={setHot} onSelect={setSelected} />
          </div>

          {/* in front of the objects: the photo below the cut */}
          <svg viewBox="0 0 800 800" className="ic-front" aria-hidden="true">
            {face && (
              <>
                <clipPath id="ic-below">
                  <path d={`M0 ${CUT_Y} H${face.left} A${(face.right - face.left) / 2} 42 0 0 0 ${face.right} ${CUT_Y} H800 V800 H0 Z`} />
                </clipPath>
                <image href={face.src} x={face.x} y={face.y} width={face.width} height={face.height} clipPath="url(#ic-below)" />
                <path d={`M${face.left} ${CUT_Y} A${(face.right - face.left) / 2} 42 0 0 0 ${face.right} ${CUT_Y}`} fill="none" stroke="#f3e6d8" strokeWidth="5" strokeLinecap="round" />
              </>
            )}

            <g className="ic-lines" stroke="#1b1a18" strokeWidth="1">
              {careers.map((c) => {
                const a = TAGS[c.id];
                const b = SPOTS[c.id];
                if (!a || !b) return null;
                return <line key={c.id} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} opacity={hot === c.id ? 0.9 : 0.18} />;
              })}
            </g>
          </svg>
          {face?.standIn && <p className="ic-note">Stand-in shown. Add your photo at public{PHOTO}</p>}
        </div>

        <ul className="ic-tags">
          {careers.map((c, i) => {
            const [x, y] = TAGS[c.id] ?? [400, 720];
            return (
              <li key={c.id} style={{ left: `${x / 8}%`, top: `${y / 8}%`, "--c": c.color, "--i": i } as React.CSSProperties}>
                <button
                  className={hot === c.id ? "is-hot" : ""}
                  onPointerEnter={() => setHot(c.id)}
                  onPointerLeave={() => setHot(null)}
                  onFocus={() => setHot(c.id)}
                  onBlur={() => setHot(null)}
                  onClick={() => setSelected(c)}
                >
                  {c.name}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <CareerModal career={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
