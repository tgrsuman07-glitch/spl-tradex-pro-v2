
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function LoginPage() {
  const navigate = useNavigate();
  const { signInWithPassword, signInWithGoogle, loading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setSubmitting(true);

    try {
      await signInWithPassword(email, password);
      navigate("/", { replace: true });
    } catch (err) {
      setError(
        "Login failed. Please check your email and password, or create an account."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setGoogleSubmitting(true);

    try {
      await signInWithGoogle();
    } catch (err) {
      console.error("Google login failed:", err);
      setError(
        "Google sign-in could not start. Please try again."
      );
      setGoogleSubmitting(false);
    }
  };

  return (
    <main className="relative flex min-h-screen min-h-[100dvh] items-center justify-center overflow-hidden bg-[#020817] px-4 py-10 text-white sm:px-6">
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#087BFF]/15 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-[#39FF14]/10 blur-[100px]" />

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00B8FF]/40 bg-[#087BFF]/15 shadow-[0_0_35px_rgba(0,184,255,0.15)]">
            <TrendingUp size={32} className="text-[#39FF14]" />
          </div>

          <h1 className="text-2xl font-black tracking-[0.12em] sm:text-3xl">
            SPL <span className="text-[#00B8FF]">TRADEX</span> PRO
          </h1>

          <p className="mt-2 text-sm text-[#A8B8CC]">
            Professional Trading Experience
          </p>
        </div>

        <section className="rounded-3xl border border-[#123B65] bg-[#07152B]/90 p-5 shadow-[0_25px_80px_rgba(0,0,0,0.4)] backdrop-blur-2xl sm:p-8">
          <div className="mb-7">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#00B8FF]">
              Welcome Back
            </p>

            <h2 className="text-2xl font-extrabold">
              Sign in to your account
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#A8B8CC]">
              Enter your registered email and password to continue.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label
                htmlFor="login-email"
                className="mb-2 block text-sm font-semibold text-[#DCE8F5]"
              >
                Email Address
              </label>

              <div className="flex min-h-12 items-center gap-3 rounded-xl border border-[#123B65] bg-[#020817]/80 px-4 focus-within:border-[#00B8FF]">
                <Mail size={18} className="shrink-0 text-[#71839B]" />

                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full min-w-0 bg-transparent py-3 text-sm text-white outline-none placeholder:text-[#71839B]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-2 block text-sm font-semibold text-[#DCE8F5]"
              >
                Password
              </label>

              <div className="flex min-h-12 items-center gap-3 rounded-xl border border-[#123B65] bg-[#020817]/80 px-4 focus-within:border-[#00B8FF]">
                <LockKeyhole size={18} className="shrink-0 text-[#71839B]" />

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full min-w-0 bg-transparent py-3 text-sm text-white outline-none placeholder:text-[#71839B]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="shrink-0 text-[#71839B] hover:text-white"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm leading-5 text-red-300"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || googleSubmitting || loading}
              className="flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#39FF14] to-[#22C55E] px-5 py-3 text-sm font-extrabold text-[#03120A] shadow-[0_8px_25px_rgba(57,255,20,0.13)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#123B65]" />
            <span className="text-xs text-[#71839B]">
              OR CONTINUE WITH
            </span>
            <div className="h-px flex-1 bg-[#123B65]" />
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={googleSubmitting || submitting || loading}
            className="flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-[#315071] bg-[#0B1D35] px-5 py-3 text-sm font-bold text-white transition hover:border-[#00B8FF] hover:bg-[#102746] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-sm font-black">
              <span className="bg-gradient-to-r from-blue-500 via-green-500 to-red-500 bg-clip-text text-transparent">
                G
              </span>
            </span>
            {googleSubmitting
              ? "Connecting to Google..."
              : "Continue with Google"}
          </button>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#A8B8CC]">
            <ShieldCheck size={16} className="text-[#39FF14]" />
            Your account is protected by secure authentication.
          </div>

          <p className="mt-7 text-center text-sm text-[#A8B8CC]">
            New to SPL TradeX Pro?{" "}
            <Link
              to="/register"
              className="font-bold text-[#39FF14] hover:underline"
            >
              Create Account
            </Link>
          </p>
        </section>

        <p className="mt-6 text-center text-xs text-[#71839B]">
          © {new Date().getFullYear()} SPL TradeX Pro. All rights reserved.
        </p>
      </div>
    </main>
  );
}
