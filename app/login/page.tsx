
"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [role, setRole] = useState<"driver" | "provider">("driver");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { role },
        },
      });

      setLoading(false);

      if (error) {
        setMessage(error.message);
        return;
      }

      setMessage(
        "Account created! Please check your email to confirm your account."
      );
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    window.location.href = "/";
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#050914",
      color: "white",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "24px"
    }}>
      <form onSubmit={handleSubmit} style={{
        width: "100%",
        maxWidth: "420px",
        padding: "32px",
        background: "#101b30",
        border: "1px solid #2675d8",
        borderRadius: "18px"
      }}>
        <h1 style={{ color: "#3994ff", textAlign: "center" }}>
          ROADLINK
        </h1>

        <h2 style={{ textAlign: "center" }}>
          {mode === "login" ? "Welcome Back" : "Create Account"}
        </h2>

        <p style={{ textAlign: "center", color: "#b8c5d8" }}>
          Your Road. Your Support.
        </p>

        {mode === "signup" && (
          <>
            <label>Account Type</label>
            <select
              value={role}
              onChange={(e) =>
                setRole(e.target.value as "driver" | "provider")
              }
              style={fieldStyle}
            >
              <option value="driver">Driver</option>
              <option value="provider">Service Provider</option>
            </select>
          </>
        )}

        <label>Email</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={fieldStyle}
        />

        <label>Password</label>
        <input
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={fieldStyle}
        />

        <button type="submit" disabled={loading} style={buttonStyle}>
          {loading
            ? "Please wait..."
            : mode === "login"
            ? "Login"
            : "Create Account"}
        </button>

        <p style={{ textAlign: "center", color: "#b8c5d8" }}>
          {mode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}
        </p>

        <button
          type="button"
          onClick={() => {
            setMode(mode === "login" ? "signup" : "login");
            setMessage("");
          }}
          style={switchStyle}
        >
          {mode === "login" ? "Sign Up" : "Back to Login"}
        </button>

        {message && (
          <p style={{ color: "#7db8ff", textAlign: "center" }}>
            {message}
          </p>
        )}
      </form>
    </main>
  );
}

const fieldStyle = {
  width: "100%",
  padding: "13px",
  marginTop: "8px",
  marginBottom: "20px",
  borderRadius: "8px",
  border: "1px solid #42618a",
  background: "#071020",
  color: "white",
  boxSizing: "border-box" as const,
};

const buttonStyle = {
  width: "100%",
  padding: "14px",
  background: "#1677e8",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontWeight: "bold" as const,
  cursor: "pointer",
};

const switchStyle = {
  width: "100%",
  padding: "12px",
  background: "transparent",
  color: "#3994ff",
  border: "1px solid #2675d8",
  borderRadius: "8px",
  cursor: "pointer",
};
