
"use client";

import { useState, type FormEvent } from "react";
import { supabase } from "../../../../lib/supabase";

type Role = "driver" | "provider";

export default function AuthPage() {
  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [role, setRole] = useState<Role>("driver");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name, role, phone },
          },
        });

        if (error) throw error;

        if (data.user && data.session) {
          const { error: profileError } = await supabase
            .from("profiles")
            .insert({
              id: data.user.id,
              full_name: name,
              phone,
              role,
            });

          if (profileError) throw profileError;
        }

        setMessage(
          data.session
            ? "Your ROADLINK account has been created successfully."
            : "Check your email to confirm your account."
        );
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        window.location.href = "/";
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-5 py-10 text-white">
      <div className="w-full max-w-md rounded-2xl border border-yellow-500/40 bg-slate-900 p-8">
        <a
          href="/"
          className="block text-center text-3xl font-black tracking-widest text-yellow-400"
        >
          ROADLINK
        </a>

        <p className="mb-8 mt-2 text-center text-sm text-slate-400">
          YOUR ROAD. YOUR SUPPORT.
        </p>

        <div className="mb-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setMessage("");
            }}
            className={`rounded-lg p-3 font-bold ${
              mode === "signup"
                ? "bg-yellow-400 text-black"
                : "bg-slate-800"
            }`}
          >
            Sign Up
          </button>

          <button
            type="button"
            onClick={() => {
              setMode("login");
              setMessage("");
            }}
            className={`rounded-lg p-3 font-bold ${
              mode === "login"
                ? "bg-yellow-400 text-black"
                : "bg-slate-800"
            }`}
          >
            Log In
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("driver")}
                  className={`rounded-lg p-3 font-bold ${
                    role === "driver"
                      ? "bg-yellow-400 text-black"
                      : "bg-slate-800"
                  }`}
                >
                  Driver
                </button>

                <button
                  type="button"
                  onClick={() => setRole("provider")}
                  className={`rounded-lg p-3 font-bold ${
                    role === "provider"
                      ? "bg-yellow-400 text-black"
                      : "bg-slate-800"
                  }`}
                >
                  Provider
                </button>
              </div>

              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full rounded-lg bg-slate-800 p-4"
              />

              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                className="w-full rounded-lg bg-slate-800 p-4"
              />
            </>
          )}

          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            className="w-full rounded-lg bg-slate-800 p-4"
          />

          <input
            required
            minLength={6}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (at least 6 characters)"
            className="w-full rounded-lg bg-slate-800 p-4"
          />

          <button
            disabled={loading}
            type="submit"
            className="w-full rounded-lg bg-yellow-400 p-4 font-black text-black disabled:opacity-50"
          >
            {loading
              ? "Please wait..."
              : mode === "signup"
                ? "Create Account"
                : "Log In"}
          </button>
        </form>

        {message && (
          <p className="mt-5 break-words rounded-lg bg-slate-800 p-4 text-sm text-green-400">
            {message}
          </p>
        )}

        <a
          href="/"
          className="mt-6 block text-center text-sm text-yellow-400 underline"
        >
          Back to ROADLINK
        </a>
      </div>
    </main>
  );
}
