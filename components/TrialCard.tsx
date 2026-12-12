"use client";

import { useState } from "react";

type Line = { item: string; qty: number; price: number; shown: number };

// The third line is wrong on purpose: 3 x 650 is 1,950, not 1,850.
const LINES: Line[] = [
  { item: "Notebook packs", qty: 12, price: 85, shown: 1020 },
  { item: "Printer paper", qty: 5, price: 240, shown: 1200 },
  { item: "Ink cartridges", qty: 3, price: 650, shown: 1850 },
  { item: "Stapler sets", qty: 4, price: 120, shown: 480 },
  { item: "Whiteboard markers", qty: 10, price: 45, shown: 450 },
];

const TOTAL_SHOWN = LINES.reduce((sum, l) => sum + l.shown, 0);
const money = (n: number) => "₹" + n.toLocaleString("en-IN");
const FEELINGS = ["I liked it", "It was okay", "It felt tedious"];

export default function TrialCard() {
  const [picked, setPicked] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const [feeling, setFeeling] = useState<string | null>(null);

  function pick(index: number) {
    if (solved) return;
    setPicked(index);
    const line = LINES[index];
    if (line.qty * line.price !== line.shown) setSolved(true);
  }

  function reset() {
    setPicked(null);
    setSolved(false);
    setFeeling(null);
  }

  const line = picked !== null ? LINES[picked] : null;

  let feedback: React.ReactNode = (
    <p>Tap the line you think is wrong. Check quantity times price.</p>
  );
  if (line && solved) {
    feedback = (
      <p>
        Found it. {line.qty} × {money(line.price)} is{" "}
        <strong>{money(line.qty * line.price)}</strong>, not{" "}
        {money(line.shown)}. The invoice total is{" "}
        {money(line.qty * line.price - line.shown)} too low because of it.
      </p>
    );
  } else if (line) {
    feedback = (
      <p>
        {line.item}: {line.qty} × {money(line.price)} is{" "}
        {money(line.qty * line.price)}. That line is correct. Try another.
      </p>
    );
  }

  return (
    <article
      className={"trial glow-card" + (solved ? " is-solved" : "")}
      aria-labelledby="trial-title"
    >
      <header className="trial-head">
        <div className="trial-tags">
          <span className="chip">Finance trial</span>
          <span className="trial-step">Task 1 of 3</span>
        </div>
        <h2 id="trial-title">Find the billing mistake</h2>
        <p>
          A supplier sent this invoice to your team. One line doesn&apos;t add
          up.
        </p>
      </header>

      <div className="invoice" role="group" aria-label="Invoice lines">
        <div className="invoice-row invoice-cols" aria-hidden="true">
          <span>Item</span>
          <span>Qty</span>
          <span>Price</span>
          <span>Line total</span>
        </div>
        {LINES.map((l, i) => {
          const state =
            picked === i
              ? solved
                ? "is-error"
                : "is-correct"
              : undefined;
          return (
            <button
              key={l.item}
              type="button"
              className={"invoice-row invoice-line " + (state ?? "")}
              onClick={() => pick(i)}
              disabled={solved && picked !== i}
              aria-pressed={picked === i}
            >
              <span>{l.item}</span>
              <span>{l.qty}</span>
              <span>{money(l.price)}</span>
              <span>{money(l.shown)}</span>
            </button>
          );
        })}
        <div className="invoice-row invoice-total">
          <span>Invoice total</span>
          <span />
          <span />
          <span>{money(TOTAL_SHOWN)}</span>
        </div>
      </div>

      <div className="trial-feedback" aria-live="polite">
        {feedback}

        {solved && !feeling && (
          <div className="reflect">
            <p className="reflect-q">How did that task feel?</p>
            <div className="reflect-options">
              {FEELINGS.map((f) => (
                <button
                  key={f}
                  type="button"
                  className="btn btn-quiet"
                  onClick={() => setFeeling(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        )}

        {solved && feeling && (
          <div className="reflect">
            <p>
              Saved: &ldquo;{feeling}.&rdquo; Your fit report is built from
              answers like this across every trial you finish.
            </p>
            <div className="reflect-options">
              <a className="btn btn-primary" href="#join">
                Join the waitlist
              </a>
              <button type="button" className="btn btn-quiet" onClick={reset}>
                Try again
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
