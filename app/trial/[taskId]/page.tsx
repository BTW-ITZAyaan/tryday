"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { TASKS, Task } from "@/data/tasks";
import ConfettiEffect from "@/components/ConfettiEffect";
import MentorHintModal from "@/components/MentorHintModal";
import ShareableCredentialCard from "@/components/ShareableCredentialCard";

export default function DynamicTrialPage() {
  const params = useParams();
  const taskId = params.taskId as string;
  const task: Task | undefined = TASKS[taskId] || TASKS["coding-checkout-bug"];

  const [step, setStep] = useState<"brief" | "work" | "twist" | "done">("brief");
  const [content, setContent] = useState(task.starterWork.initialContent);
  const [notes, setNotes] = useState("");
  const [evaluating, setEvaluating] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<{ score: number; feedback: string; passed: boolean } | null>(null);

  const runAiEvaluation = async (text: string) => {
    try {
      const res = await fetch("/api/evaluate-trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          taskId: task.id,
          taskType: task.id.split("-")[0], // 'finance', 'coding', 'marketing'
          content: text,
        }),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      console.error("AI evaluation unavailable, falling back:", e);
    }
    return null;
  };

  const handleFirstSubmit = async () => {
    setEvaluating(true);
    setFeedback("");

    // Run intelligent evaluation for instant feedback
    const ai = await runAiEvaluation(content + " " + notes);
    if (ai) setAiFeedback(ai);

    setTimeout(() => {
      setEvaluating(false);
      // Check first stage requirements
      const hasKeywords = task.evaluationCriteria.requiredKeywords.some((kw) =>
        content.toLowerCase().includes(kw.toLowerCase()) || notes.toLowerCase().includes(kw.toLowerCase())
      );

      if (hasKeywords) {
        if (task.twist.triggerAfterFirstSubmit && step === "work") {
          setStep("twist");
        } else {
          setStep("done");
        }
      } else {
        setFeedback(
          ai?.feedback
            ? `The manager reviewed this draft:\n\n${ai.feedback}`
            : "The manager reviewed this draft: The core issue hasn't been completely resolved yet. Double-check the brief requirements."
        );
      }
    }, 400);
  };

  const handleFinalSubmit = async () => {
    setEvaluating(true);
    setFeedback("");

    const hasTwistKeywords = task.evaluationCriteria.twistKeywords.some((kw) =>
      content.toLowerCase().includes(kw.toLowerCase()) || notes.toLowerCase().includes(kw.toLowerCase())
    );

    if (hasTwistKeywords) {
      // Get final intelligent score
      const ai = await runAiEvaluation(content + " " + notes);
      const finalScore = ai?.score ?? task.evaluationCriteria.passScore;

      try {
        await fetch("/api/submit-trial", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            taskId: task.id,
            content,
            notes,
            score: finalScore,
            status: "approved",
          }),
        });
      } catch (e) {
        console.error("Failed to persist submission:", e);
      }

      // Fire the score-published email notification (non-blocking)
      fetch("/api/send-notification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          trigger: "score_published",
          meta: { taskTitle: task.title, score: finalScore },
        }),
      }).catch(() => {});

      if (ai) setAiFeedback(ai);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 1500);
      setEvaluating(false);
      setStep("done");
    } else {
      const ai = await runAiEvaluation(content + " " + notes);
      setEvaluating(false);
      setFeedback(
        ai?.feedback
          ? `Almost there! Manager review:\n\n${ai.feedback}`
          : "Almost there! The manager noted that your solution doesn't fully account for the updated requirements (see manager update above)."
      );
    }
  };

  return (
    <>
      <div style={{ minHeight: "100vh", backgroundColor: "#0a0a0a", color: "#f3f4f6", fontFamily: "var(--font-sans, sans-serif)", padding: "2rem 1rem" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>

          {/* Navigation Bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", borderBottom: "1px solid #222", paddingBottom: "1rem" }}>
            <div>
              <Link href="/" style={{ color: "#888", textDecoration: "none", fontSize: "0.85rem" }}>← Back to Tryday Hub</Link>
              <h1 style={{ fontSize: "1.4rem", fontWeight: "bold", marginTop: "0.25rem", color: "#fff" }}>
                {task.title}
              </h1>
            </div>
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <span style={{ fontSize: "0.8rem", color: "#aaa", background: "#1c1917", padding: "4px 10px", borderRadius: "6px", border: "1px solid #333" }}>
                🏢 {task.company.name}
              </span>
              <span style={{ fontSize: "0.8rem", color: "#2dd4bf", background: "#042f2e", padding: "4px 10px", borderRadius: "6px", border: "1px solid #115e59" }}>
                Stage: Perform
              </span>
            </div>
          </div>

          {/* STEP 1: The Manager Brief */}
          {step === "brief" && (
            <div style={{ background: "#121216", border: "1px solid #262630", borderRadius: "12px", padding: "2rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "1.25rem" }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "#2dd4bf", color: "#000", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", fontSize: "1.1rem" }}>
                  {task.manager.name[0]}
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.05rem", color: "#fff" }}>{task.manager.name} — {task.manager.role}</h3>
                  <span style={{ fontSize: "0.8rem", color: "#888" }}>{task.company.name} ({task.company.industry}) • {task.manager.timeAgo}</span>
                </div>
              </div>

              <div style={{ background: "#18181f", borderLeft: "3px solid #2dd4bf", padding: "1rem 1.25rem", borderRadius: "0 8px 8px 0", marginBottom: "1.5rem" }}>
                <p style={{ margin: 0, lineHeight: "1.6", color: "#e5e7eb", fontSize: "1rem" }}>
                  &ldquo;{task.brief}&rdquo;
                </p>
              </div>

              <div style={{ background: "#17171c", padding: "1rem", borderRadius: "8px", border: "1px solid #2a2a35", marginBottom: "1.5rem" }}>
                <span style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "#a1a1aa", display: "block", marginBottom: "6px" }}>
                  Expected Deliverable:
                </span>
                <p style={{ margin: 0, fontSize: "0.9rem", color: "#d1d5db" }}>
                  Edit the file directly in the workspace, add an explanation for {task.manager.name}, and submit.
                </p>
              </div>

              <button
                onClick={() => setStep("work")}
                style={{ background: "#2dd4bf", color: "#000", border: "none", padding: "0.8rem 1.8rem", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", fontSize: "0.95rem" }}
              >
                Open Work Simulation →
              </button>
            </div>
          )}

          {/* STEP 2: The Work Workspace */}
          {(step === "work" || step === "twist") && (
            <div>
              {/* The Sudden Twist from Manager */}
              {step === "twist" && (
                <div style={{ background: "#1e1b4b", border: "1px solid #4338ca", borderRadius: "10px", padding: "1.2rem 1.5rem", marginBottom: "1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#a5b4fc", fontWeight: "bold", fontSize: "0.95rem", marginBottom: "6px" }}>
                    <span>⚠️ New Priority from {task.manager.name}:</span>
                  </div>
                  <p style={{ margin: 0, fontSize: "0.95rem", color: "#e0e7ff", lineHeight: "1.5" }}>
                    &ldquo;{task.twist.message}&rdquo;
                  </p>
                  <div style={{ marginTop: "8px", fontSize: "0.85rem", color: "#818cf8" }}>
                    💡 Hint: {task.twist.hint}
                  </div>
                </div>
              )}

              {/* Editor Container */}
              <div style={{ background: "#121216", border: "1px solid #262630", borderRadius: "12px", overflow: "hidden", marginBottom: "1.5rem" }}>
                <div style={{ background: "#18181f", padding: "0.75rem 1rem", borderBottom: "1px solid #272730", fontSize: "0.85rem", color: "#a1a1aa", display: "flex", justifyContent: "space-between" }}>
                  <span>📄 {task.starterWork.fileName}</span>
                  <span>Mode: {task.starterWork.language}</span>
                </div>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={12}
                  style={{
                    width: "100%",
                    background: "#09090c",
                    color: "#38bdf8",
                    fontFamily: "monospace",
                    padding: "1rem",
                    border: "none",
                    outline: "none",
                    fontSize: "0.95rem",
                    lineHeight: "1.5",
                    resize: "vertical",
                  }}
                />
              </div>

              {/* Notes to the Manager */}
              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "#9ca3af" }}>
                  Your note to {task.manager.name} ({task.manager.role}):
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={`Summarize your logic and why this solves ${task.company.name}'s problem...`}
                  rows={3}
                  style={{ width: "100%", background: "#121216", color: "#fff", border: "1px solid #262630", borderRadius: "8px", padding: "0.75rem", fontSize: "0.9rem", outline: "none" }}
                />
              </div>

              {feedback && (
                <div style={{ color: "#f87171", background: "rgba(239, 68, 68, 0.12)", border: "1px solid rgba(239, 68, 68, 0.3)", padding: "0.85rem", borderRadius: "8px", marginBottom: "1.2rem", fontSize: "0.9rem" }}>
                  {feedback}
                </div>
              )}

              <button
                onClick={step === "work" ? handleFirstSubmit : handleFinalSubmit}
                disabled={evaluating}
                style={{
                  background: "#2dd4bf",
                  color: "#000",
                  border: "none",
                  padding: "0.85rem 1.5rem",
                  borderRadius: "8px",
                  fontWeight: "bold",
                  cursor: "pointer",
                  width: "100%",
                  fontSize: "1rem",
                }}
              >
                {evaluating
                  ? "Submitting to Manager & Running Automated Checks..."
                  : step === "work"
                  ? "Submit Initial Work for Review"
                  : "Submit Final Adjusted Solution"}
              </button>
            </div>
          )}

          {/* STEP 3: Completed & Evaluated */}
          {step === "done" && (
            <div style={{ background: "#121216", border: "1px solid #262630", borderRadius: "12px", padding: "2.5rem", textAlign: "center" }}>
              <div style={{ fontSize: "3rem", marginBottom: "0.75rem" }}>🏆</div>
              <h2 style={{ fontSize: "1.75rem", marginBottom: "0.5rem", color: "#fff" }}>
                Work Approved by {task.company.name}!
              </h2>
              <p style={{ color: "#9ca3af", maxWidth: "550px", margin: "0 auto 1.5rem", lineHeight: "1.6" }}>
                You successfully tackled a real-world task simulated directly from <strong>{task.company.name}</strong>. Here is your evaluation score:
              </p>

              <div style={{ background: "#181822", border: "1px solid #2dd4bf44", padding: "1.5rem", borderRadius: "10px", marginBottom: "2rem", display: "inline-block", textAlign: "left", width: "100%", maxWidth: "500px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <span style={{ fontSize: "0.8rem", color: "#888", textTransform: "uppercase" }}>Performance Score</span>
                  <span style={{ fontSize: "1.3rem", fontWeight: "bold", color: "#2dd4bf" }}>{aiFeedback?.score ?? task.evaluationCriteria.passScore} / 100</span>
                </div>
                <p style={{ fontSize: "0.9rem", color: "#e5e7eb", margin: 0, lineHeight: "1.5", fontStyle: "italic" }}>
                  &ldquo;{aiFeedback?.feedback || task.evaluationCriteria.feedbackTemplate}&rdquo; — {task.manager.name} ({task.company.name})
                </p>
              </div>

              {/* Shareable Verified Credential */}
              <ShareableCredentialCard
                userEmail="you@tryday.io"
                taskTitle={task.title}
                score={aiFeedback?.score ?? task.evaluationCriteria.passScore}
                archetype="Tryday Certified Professional"
              />

              <div>
                <Link
                  href="/"
                  style={{ background: "#2dd4bf", color: "#000", textDecoration: "none", padding: "0.75rem 2rem", borderRadius: "8px", fontWeight: "bold", display: "inline-block" }}
                >
                  Explore More Real Company Tasks →
                </Link>
              </div>
            </div>
          )}

        </div>
      </div>

      <ConfettiEffect trigger={showConfetti} />
      <MentorHintModal taskTitle={task.title} />
    </>
  );
}