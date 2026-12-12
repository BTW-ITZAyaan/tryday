"use client";

import { useState } from "react";
import Link from "next/link";

export default function CodingTrialPage() {
  const [step, setStep] = useState<"brief" | "coding" | "twist" | "done">("brief");
  const [code, setCode] = useState(`function calculateTotal(items, discountCode) {
  let subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (discountCode) {
    // BUG 1: discountCode can be lowercase, but coupons are uppercase
    // BUG 2: missing check if coupon exists or percentage is undefined
    let percent = activeCoupons[discountCode].percentage;
    subtotal = subtotal - (subtotal * percent);
  }

  // BUG 3: Does not handle items with quantity = 0 or negative values correctly
  return subtotal;
}`);

  const [explanation, setExplanation] = useState("");
  const [feedback, setFeedback] = useState("");
  const [testing, setTesting] = useState(false);

  const runTests = () => {
    setTesting(true);
    setTimeout(() => {
      setTesting(false);
      if (code.includes("toUpperCase") || code.includes("?.percentage") || code.toLowerCase().includes("qty") || code.includes("item.quantity > 0")) {
        if (step === "coding") {
          // Trigger the twist!
          setStep("twist");
        } else {
          setStep("done");
        }
      } else {
        setFeedback("Tests failed: The checkout still crashes on lowercase discount codes or missing quantities. Try checking coupon casing and item quantities.");
      }
    }, 1000);
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0a0a0a", color: "#f3f4f6", fontFamily: "var(--font-sans, sans-serif)", padding: "2rem 1rem" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", borderBottom: "1px solid #222", paddingBottom: "1rem" }}>
          <div>
            <Link href="/" style={{ color: "#888", textDecoration: "none", fontSize: "0.9rem" }}>← Back to Tryday</Link>
            <h1 style={{ fontSize: "1.5rem", fontWeight: "bold", marginTop: "0.25rem" }}>Coding Trial: The Broken Checkout</h1>
          </div>
          <div style={{ background: "#1e1e2e", padding: "0.5rem 1rem", borderRadius: "8px", border: "1px solid #333", fontSize: "0.85rem", color: "#2dd4bf" }}>
            Stage: Perform (Work Simulation)
          </div>
        </div>

        {/* Step 1: The Brief */}
        {step === "brief" && (
          <div style={{ background: "#121216", border: "1px solid #262630", borderRadius: "12px", padding: "2rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1rem" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#2dd4bf", color: "#000", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold" }}>
                A
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: "1rem" }}>Alex — Engineering Manager</h3>
                <span style={{ fontSize: "0.8rem", color: "#888" }}>QuickStore Inc. • 10 mins ago</span>
              </div>
            </div>

            <p style={{ lineHeight: "1.6", color: "#d1d5db", marginBottom: "1.5rem" }}>
              &ldquo;Hey! Welcome aboard. Customers are reporting that when they apply discount codes on mobile, the checkout total turns into NaN or crashes. Can you look at our pricing calculation function, fix the bug, and explain your fix? Take your time.&rdquo;
            </p>

            <button
              onClick={() => setStep("coding")}
              style={{ background: "#2dd4bf", color: "#000", border: "none", padding: "0.75rem 1.5rem", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}
            >
              Open Code Editor →
            </button>
          </div>
        )}

        {/* Step 2: The Coding Editor */}
        {(step === "coding" || step === "twist") && (
          <div>
            {step === "twist" && (
              <div style={{ background: "#1e1b4b", border: "1px solid #312e81", borderRadius: "10px", padding: "1rem 1.5rem", marginBottom: "1.5rem" }}>
                <span style={{ color: "#818cf8", fontWeight: "bold", display: "block", marginBottom: "4px" }}>🔔 Manager Update from Alex:</span>
                <p style={{ margin: 0, fontSize: "0.95rem", color: "#e0e7ff" }}>
                  &ldquo;Good catch on the coupon code! One more thing support just flagged: items with quantity = 0 or negative quantities are breaking the subtotal calculation. Make sure your code handles zero quantities robustly before you finish.&rdquo;
                </p>
              </div>
            )}

            <div style={{ background: "#121216", border: "1px solid #262630", borderRadius: "12px", overflow: "hidden", marginBottom: "1.5rem" }}>
              <div style={{ background: "#18181b", padding: "0.75rem 1rem", borderBottom: "1px solid #27272a", fontSize: "0.85rem", color: "#a1a1aa", display: "flex", justifyContent: "space-between" }}>
                <span>📁 cart.js</span>
                <span>Language: JavaScript</span>
              </div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                rows={12}
                style={{ width: "100%", background: "#09090b", color: "#38bdf8", fontFamily: "monospace", padding: "1rem", border: "none", outline: "none", fontSize: "0.95rem", lineHeight: "1.5" }}
              />
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "#9ca3af" }}>
                Briefly explain your fix to the manager:
              </label>
              <textarea
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                placeholder="e.g., I converted the discount code to uppercase and added a check for item quantities..."
                rows={3}
                style={{ width: "100%", background: "#121216", color: "#fff", border: "1px solid #262630", borderRadius: "8px", padding: "0.75rem", fontSize: "0.9rem", outline: "none" }}
              />
            </div>

            {feedback && (
              <p style={{ color: "#ef4444", background: "rgba(239, 68, 68, 0.1)", padding: "0.75rem", borderRadius: "8px", marginBottom: "1rem", fontSize: "0.9rem" }}>
                {feedback}
              </p>
            )}

            <button
              onClick={runTests}
              disabled={testing}
              style={{ background: "#2dd4bf", color: "#000", border: "none", padding: "0.75rem 1.5rem", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", width: "100%" }}
            >
              {testing ? "Running automated tests against checkout..." : step === "coding" ? "Submit Solution for Review" : "Submit Final Fix (with Twist)"}
            </button>
          </div>
        )}

        {/* Step 3: Done / Success */}
        {step === "done" && (
          <div style={{ background: "#121216", border: "1px solid #262630", borderRadius: "12px", padding: "2.5rem", textAlign: "center" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎉</div>
            <h2 style={{ fontSize: "1.75rem", marginBottom: "0.5s", color: "#fff" }}>Trial Completed Successfully!</h2>
            <p style={{ color: "#9ca3af", maxWidth: "500px", margin: "0 auto 1.5rem", lineHeight: "1.6" }}>
              Your code passed all automated tests and your explanation was sent to Alex. You have earned the <strong style={{ color: "#2dd4bf" }}>Verified Coding Work Badge</strong>.
            </p>

            <div style={{ background: "#18181b", padding: "1.5rem", borderRadius: "10px", marginBottom: "2rem", display: "inline-block", textAlign: "left", width: "100%", maxWidth: "450px" }}>
              <div style={{ fontSize: "0.85rem", color: "#888", marginBottom: "4px" }}>EVALUATION SCORE</div>
              <div style={{ fontSize: "1.2rem", fontWeight: "bold", color: "#2dd4bf", marginBottom: "8px" }}>94 / 100 — Excellent</div>
              <p style={{ fontSize: "0.85rem", color: "#d1d5db", margin: 0 }}>
                &ldquo;Clean logic. Handled case sensitivity and edge-case quantities correctly. Explanation was concise and clear.&rdquo; — Alex (Manager)
              </p>
            </div>

            <div>
              <Link
                href="/"
                style={{ background: "#2dd4bf", color: "#000", textDecoration: "none", padding: "0.75rem 2rem", borderRadius: "8px", fontWeight: "bold", display: "inline-block" }}
              >
                Back to Home / Explore More Careers
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
