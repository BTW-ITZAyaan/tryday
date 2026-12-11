"use client";

import { useEffect } from "react";

/**
 * All the page's interactivity that isn't tied to one component:
 * scroll reveal, scroll progress, a cursor-following light, card glow,
 * 3D tilt on the hero card, and buttons that lean toward the cursor.
 * Renders nothing. Respects "reduce motion" and ignores touch pointers.
 */
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // Tells the safety timer in layout.tsx that we started fine.
    root.dataset.fx = "ready";

    // Mark body as having a fine pointer for bg-spot opacity
    if (finePointer) {
      document.body.classList.add("has-pointer");
    }

    // 1. Scroll reveal
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    let observer: IntersectionObserver | null = null;
    if (reduce || typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.classList.add("is-in"));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              observer?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      );
      items.forEach((el) => observer?.observe(el));
    }

    // 2. Scroll progress (drives the line under the nav)
    let frame = 0;
    const updateProgress = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const max = root.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        root.style.setProperty("--progress", p.toFixed(4));
      });
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    // 3. Pointer effects (mouse only, no reduced motion)
    let tilted: HTMLElement | null = null;
    let magnet: HTMLElement | null = null;

    const resetTilt = () => {
      if (tilted) tilted.style.transform = "";
      tilted = null;
    };
    const resetMagnet = () => {
      if (magnet) magnet.style.transform = "";
      magnet = null;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;

      // Cursor light + background parallax
      root.style.setProperty("--mx", e.clientX + "px");
      root.style.setProperty("--my", e.clientY + "px");
      root.style.setProperty("--nx", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      root.style.setProperty("--ny", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));

      const target = e.target as HTMLElement | null;
      if (!target || !target.closest) return;

      // Glow that follows the cursor inside a card
      const card = target.closest<HTMLElement>(".glow-card");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--cx", e.clientX - r.left + "px");
        card.style.setProperty("--cy", e.clientY - r.top + "px");
      }

      // 3D tilt on hero card
      const tilt = target.closest<HTMLElement>("[data-tilt]");
      if (tilted && tilted !== tilt) resetTilt();
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.transform =
          "perspective(1000px) rotateX(" +
          (-py * 6).toFixed(2) +
          "deg) rotateY(" +
          (px * 8).toFixed(2) +
          "deg)";
        tilted = tilt;
      }

      // Buttons lean toward the cursor (magnetic effect)
      const btn = target.closest<HTMLElement>(".magnetic");
      if (magnet && magnet !== btn) resetMagnet();
      if (btn) {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.15;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.25;
        btn.style.transform = "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px)";
        magnet = btn;
      }
    };

    const onLeave = () => {
      resetTilt();
      resetMagnet();
    };

    if (finePointer && !reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      root.addEventListener("pointerleave", onLeave);
    }

    return () => {
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      window.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      document.body.classList.remove("has-pointer");
      onLeave();
    };
  }, []);

  return null;
}