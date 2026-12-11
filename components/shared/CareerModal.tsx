"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, X } from "lucide-react";
import type { Career } from "@/data/careers";
import "./modal.css";

// Native <dialog>: Escape closes it and keyboard focus stays inside.
export default function CareerModal({ career, onClose }: { career: Career | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (career && !el.open) el.showModal();
    if (!career && el.open) el.close();
  }, [career]);

  return (
    <dialog ref={ref} className="cm" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-labelledby="cm-title">
      {career && (
        <div className="cm-body">
          <button className="cm-close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
          <p className="cm-cat" style={{ color: career.color }}>{career.category}</p>
          <h3 id="cm-title">{career.name}</h3>
          <p>{career.description}</p>
          <p className="cm-task"><strong>Try it:</strong> {career.shortDescription}</p>
          <a className="btn btn-primary" href="#join" onClick={onClose}>
            Try this career <ArrowRight size={18} />
          </a>
        </div>
      )}
    </dialog>
  );
}
