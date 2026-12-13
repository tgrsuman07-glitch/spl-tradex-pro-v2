
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function LoginPage() {
  const navigate = useNavigate();

  const {
    signInWithPassword,
    signInWithGoogle,
    loading,
  } = useAuth();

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
      await signInWithPassword(email.trim(), password);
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
      setError("Google sign-in could not start. Please try again.");
      setGoogleSubmitting(false);
    }
  };

  const isBusy = submitting || googleSubmitting || loading;

  return (
    <main className="relative flex min-h-screen min-h-[100dvh] items-center justify-center overflow-hidden bg-tradex-background px-4 py-10 text-white sm:px-6">

      {/* Background Effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-tradex-blue/15 blur-[110px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-tradex-success/10 blur-[110px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-tradex-border/20"
      />

      <div className="relative z-10 w-full max-w-md">

        {/* Brand */}
        <div className="mb-8 text-center">

          <div className="relative mx-auto mb-5 flex h-[68px] w-[68px] items-center justify-center overflow-hidden rounded-2xl border border-tradex-electric/30 bg-tradex-gradient shadow-blue-glow">
            <TrendingUp size={34} className="text-white" />

            <div className="absolute -right-1 -top-1 h-5 w-5 rounded-full bg-tradex-success/80 blur-md" />
          </div>

          <h1 className="text-2xl font-black tracking-[0.12em] sm:text-3xl">
            SPL <span className="text-tradex-electric">TRADEX</span> PRO
          </h1>

          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="h-px w-7 bg-tradex-border" />

            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-tradex-secondary">
              Professional Trading Platform
            </p>

            <span className="h-px w-7 bg-tradex-border" />
          </div>
        </div>

        {/* Login Card */}
        <section className="relative overflow-hidden rounded-3xl border border-tradex-border/80 bg-tradex-card/95 p-5 shadow-[0_25px_90px_rgba(0,0,0,0.5)] backdrop-blur-2xl sm:p-8">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-tradex-blue/10 blur-3xl"
          />

          <div className="relative">

            {/* Heading */}
            <div className="mb-7">

              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-tradex-electric/20 bg-tradex-blue/10 px-3 py-1.5">
                <Sparkles size={13} className="text-tradex-electric" />

                <span className="text-[10px] font-bold uppercase tracking-wider text-tradex-electric">
                  Welcome Back
                </span>
              </div>

              <h2 className="text-2xl font-black tracking-tight text-white">
                Sign in to your account
              </h2>

              <p className="mt-2 text-xs leading-6 text-tradex-secondary sm:text-sm">
                Access your trading workspace with your registered account.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">

              {/* Email */}
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-2 block text-xs font-bold text-tradex-text sm:text-sm"
                >
                  Email Address
                </label>

                <div className="flex min-h-[52px] items-center gap-3 rounded-xl border border-tradex-border bg-tradex-background/80 px-4 transition-all duration-200 focus-within:border-tradex-electric/60 focus-within:shadow-[0_0_0_3px_rgba(0,217,255,0.07)]">

                  <Mail
                    size={18}
                    className="shrink-0 text-tradex-muted"
                  />

                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className="w-full min-w-0 bg-transparent py-3 text-sm text-white outline-none placeholder:text-tradex-muted"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="login-password"
                  className="mb-2 block text-xs font-bold text-tradex-text sm:text-sm"
                >
                  Password
                </label>

                <div className="flex min-h-[52px] items-center gap-3 rounded-xl border border-tradex-border bg-tradex-background/80 px-4 transition-all duration-200 focus-within:border-tradex-electric/60 focus-within:shadow-[0_0_0_3px_rgba(0,217,255,0.07)]">

                  <LockKeyhole
                    size={18}
                    className="shrink-0 text-tradex-muted"
                  />

                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className="w-full min-w-0 bg-transparent py-3 text-sm text-white outline-none placeholder:text-tradex-muted"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="shrink-0 text-tradex-muted transition hover:text-tradex-electric"
                  >
                    {showPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-tradex-danger/30 bg-tradex-danger/10 p-3 text-xs leading-5 text-tradex-danger sm:text-sm"
                >
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={isBusy}
                className="group flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-tradex-success/30 bg-tradex-success px-5 py-3 text-sm font-black text-[#03120A] shadow-green-glow transition-all duration-200 hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#03120A]/30 border-t-[#03120A]" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In to TradeX
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-tradex-border" />

              <span className="text-[10px] font-bold tracking-wider text-tradex-muted">
                OR CONTINUE WITH
              </span>

              <div className="h-px flex-1 bg-tradex-border" />
            </div>

            {/* Google Login */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isBusy}
              className="flex min-h-[52px] w-full items-center justify-center gap-3 rounded-xl border border-tradex-border bg-tradex-elevated px-5 py-3 text-sm font-bold text-white transition-all duration-200 hover:border-tradex-electric/40 hover:bg-tradex-blue/10 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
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

            {/* Security */}
            <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-tradex-success/15 bg-tradex-success/[0.05] px-3 py-3">
              <ShieldCheck
                size={17}
                className="shrink-0 text-tradex-success"
              />

              <span className="text-[10px] font-medium text-tradex-secondary sm:text-xs">
                Your account is protected by secure authentication.
              </span>
            </div>

            {/* Register */}
            <p className="mt-7 text-center text-xs text-tradex-secondary sm:text-sm">
              New to SPL TradeX Pro?{" "}

              <Link
                to="/register"
                className="font-extrabold text-tradex-success transition hover:text-tradex-electric hover:underline"
              >
                Create Account
              </Link>
            </p>
          </div>
        </section>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-[10px] text-tradex-muted">
            © {new Date().getFullYear()} SPL TradeX Pro. All rights reserved.
          </p>

          <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-tradex-muted/70">
            Secure · Professional · Built for Markets
          </p>
        </div>
      </div>
    </main>
  );
}
