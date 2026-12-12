"use client";

import { useState } from "react";
import Link from "next/link";

// Simple data for the trial cards on the homepage
const TRIAL_CARDS = [
  {
    id: "coding",
    field: "Coding",
    task: "Fix a checkout bug in a React component",
    company: "QuickStore",
    color: "#2dd4bf",
    link: "/trial/coding-checkout-bug",
    description: "Find the NaN bug, fix it, and explain your fix to the engineering manager."
  },
  {
    id: "finance",
    field: "Finance",
    task: "Find the billing discrepancy in a supplier invoice",
    company: "Apex Logistics",
    color: "#d4a843",
    link: "/trial/finance-reconcile-invoice",
    description: "Spot the math error, calculate the corrected total, and email the vendor politely."
  },
  {
    id: "marketing",
    field: "Marketing",
    task: "Reallocate a ₹10,000 ad budget",
    company: "GlowAura Skincare",
    color: "#e85d75",
    link: "/trial/marketing-budget-reallocation",
    description: "Analyze campaign performance, recommend where to shift ₹5,000, and handle a last-minute change from the growth lead."
  }
];

export default function TrialCard({ card }: { card: (typeof TRIAL_CARDS)[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={card.link}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <article
        className="trial-card glow-card"
        style={{
          background: hovered ? "#1f2937" : "#111827",
          borderColor: card.color,
          transition: "all 0.2s ease",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <header className="trial-header">
          <div className="trial-badge" style={{ backgroundColor: card.color, color: "#000" }}>
            {card.field}
          </div>
          <span className="trial-company" style={{ color: "#9ca3af" }}>
            From {card.company}
          </span>
        </header>
        <h2 className="trial-title" style={{ color: "#f9fafb" }}>{card.task}</h2>
        <p className="trial-desc" style={{ color: "#d1d5db" }}>{card.description}</p>
        <div className="trial-cta" style={{ marginTop: "auto" }}>
          <span className="trial-link" style={{ color: card.color, fontWeight: "600" }}>
            Start this trial →
          </span>
        </div>
      </article>
    </Link>
  );
}
