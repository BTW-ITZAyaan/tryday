"use client";

import { useState } from "react";
import GoogleSignInButton from "./GoogleSignInButton";

type Status = "idle" | "sending" | "done" | "error";

export default function WaitlistForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          role: data.get("role"),
          interest: data.get("interest"),
          website: data.get("website"), // honeypot, should stay empty
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error || "Something went wrong. Try again in a minute.");
        setStatus("error");
        return;
      }
      setStatus("done");
      form.reset();
    } catch {
      setError("Couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="form-done" role="status">
        <h3>You&apos;re on the list.</h3>
        <p>
          We&apos;ll email you when the first trials open. Your first one is
          free.
        </p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate={false}>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
        />
      </div>

      <div className="field">
        <label htmlFor="role">I am</label>
        <select id="role" name="role" defaultValue="student" required>
          <option value="student">A student</option>
          <option value="switcher">Thinking of changing careers</option>
          <option value="company">A company with tasks to share</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="interest">Which field do you most want to try?</label>
        <select id="interest" name="interest" defaultValue="finance">
          <option value="finance">Finance</option>
          <option value="marketing">Marketing</option>
          <option value="coding">Coding</option>
          <option value="other">Something else</option>
        </select>
      </div>

      {/* Honeypot: hidden from people, bots tend to fill it in. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        className="btn btn-primary btn-wide magnetic"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Joining…" : "Join the waitlist"}
      </button>

      <div style={{ display: "flex", alignItems: "center", margin: "1rem 0", gap: "10px", color: "#888", fontSize: "0.85rem" }}>
        <div style={{ flex: 1, height: "1px", backgroundColor: "#333" }} />
        <span>or</span>
        <div style={{ flex: 1, height: "1px", backgroundColor: "#333" }} />
      </div>

      <GoogleSignInButton />

      {status === "error" && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}