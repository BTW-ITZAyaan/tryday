"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function GoogleSignInButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const supabase = createClient();

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError("");

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        setError(error.message);
        setLoading(false);
      }
    } catch {
      setError("Failed to connect to Google. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: "1rem" }}>
      <button
        type="button"
        onClick={handleGoogleSignIn}
        disabled={loading}
        className="btn btn-secondary btn-wide magnetic"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          width: "100%",
          backgroundColor: "#fff",
          color: "#111",
          border: "1px solid #ccc",
          fontWeight: 600,
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.1.74-2.5 1.18-4.05 1.18-3.12 0-5.77-2.1-6.72-4.93H1.19v3.15C3.17 21.31 7.24 24 12 24z"
          />
          <path
            fill="#FBBC05"
            d="M5.28 14.29c-.25-.74-.38-1.54-.38-2.29s.13-1.55.38-2.29V6.56H1.19C.43 8.08 0 9.8 0 12s.43 3.92 1.19 5.44l4.09-3.15z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.24 0 3.17 2.69 1.19 6.56l4.09 3.15c.95-2.83 3.6-4.96 6.72-4.96z"
          />
        </svg>
        {loading ? "Connecting to Google..." : "Continue with Google"}
      </button>

      {error && (
        <p style={{ color: "#ef4444", fontSize: "0.85rem", marginTop: "0.5s", textAlign: "center" }}>
          {error}
        </p>
      )}
    </div>
  );
}
