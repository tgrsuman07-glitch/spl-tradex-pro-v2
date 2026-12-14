
import React, { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  UserRound,
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function RegisterPage() {
  const navigate = useNavigate();

  const {
    user,
    profile,
    loading: authLoading,
    isAuthenticated,
    isRegistrationComplete,
    requestEmailOtp,
    verifyEmailOtp,
    completeRegistration,
    signInWithGoogle,
    signOut,
  } = useAuth();

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [fullName, setFullName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!authLoading && isAuthenticated && !isRegistrationComplete) {
      setEmail(user?.email || "");
      setFullName(
        profile?.full_name ||
          user?.user_metadata?.full_name ||
          user?.user_metadata?.name ||
          ""
      );
      setStep(3);
    }
  }, [
    authLoading,
    isAuthenticated,
    isRegistrationComplete,
    user,
    profile,
  ]);

  const handleSendOtp = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    setLoading(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();
      await requestEmailOtp(normalizedEmail);
      setEmail(normalizedEmail);
      setOtp("");
      setStep(2);
      setSuccess("Verification code sent. Please check your email.");
    } catch (err) {
      setError(err.message || "Unable to send verification code.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!/^\d{8}$/.test(otp)) {
      setError("Please enter the complete 8-digit OTP.");
      return;
    }

    setLoading(true);

    try {
      await verifyEmailOtp(email, otp);
      setStep(3);
      setSuccess("Email verified successfully.");
    } catch (err) {
      setError(
        err.message || "OTP verification failed. Check the code and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await signInWithGoogle();
    } catch (err) {
      setError(
        err.message ||
          "Google sign-in is unavailable. Please try email registration."
      );
      setLoading(false);
    }
  };

  const handleAccountSignOut = async () => {
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await signOut();

      setStep(1);
      setEmail("");
      setOtp("");
      setFullName("");
      setPassword("");
      setConfirmPassword("");
      setShowPassword(false);

      setSuccess(
        "Signed out successfully. You can now use another email address."
      );
    } catch (err) {
      setError(err.message || "Unable to sign out.");
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteRegistration = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await completeRegistration(fullName, password);
      setSuccess("Your account has been created successfully.");
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message || "Unable to complete registration.");
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#070B14] px-5 text-white">
        <div className="text-center">
          <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-[#20344D] border-t-[#39FF14]" />
          <h1 className="text-lg font-extrabold tracking-wider">
            SPL <span className="text-[#27BFFF]">TRADEX</span> PRO
          </h1>
          <p className="mt-2 text-sm text-[#9AADC5]">
            Checking your account...
          </p>
        </div>
      </main>
    );
  }

  if (isAuthenticated && isRegistrationComplete) {
    return <Navigate to="/" replace />;
  }

  const steps = ["Email", "Verification", "Create Password"];

  return (
    <main className="relative flex min-h-screen min-h-[100dvh] items-center justify-center overflow-hidden bg-[#070B14] px-4 py-10 text-white sm:px-6">
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#286BFF]/15 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-[#39FF14]/10 blur-[100px]" />

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#27BFFF]/40 bg-[#286BFF]/15 shadow-[0_0_35px_rgba(0,184,255,0.15)]">
            <TrendingUp size={32} className="text-[#39FF14]" />
          </div>

          <h1 className="text-2xl font-black tracking-[0.12em] sm:text-3xl">
            SPL <span className="text-[#27BFFF]">TRADEX</span> PRO
          </h1>

          <p className="mt-2 text-sm text-[#9AADC5]">
            Create your secure trading account
          </p>
        </div>

        <section className="rounded-3xl border border-[#20344D] bg-[#0A1220]/90 p-5 shadow-[0_25px_80px_rgba(0,0,0,0.4)] backdrop-blur-2xl sm:p-8">
          <div className="mb-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#27BFFF]">
              Account Registration
            </p>

            <h2 className="text-2xl font-extrabold">
              Create Account
            </h2>

            <p className="mt-2 text-sm text-[#9AADC5]">
              Complete all three steps to register.
            </p>
          </div>

          {isAuthenticated && !isRegistrationComplete && (
            <div className="mb-5 rounded-xl border border-[#27BFFF]/30 bg-[#070B14]/80 p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#27BFFF]">
                Currently Signed In
              </p>

              <p className="break-all text-sm font-bold text-white">
                {user?.email || email || "Email unavailable"}
              </p>

              <button
                type="button"
                onClick={handleAccountSignOut}
                disabled={loading}
                className="mt-3 flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-bold text-red-300 transition hover:bg-red-500/20 disabled:opacity-50"
              >
                <LogOut size={15} />
                {loading ? "Signing Out..." : "Sign Out"}
              </button>
            </div>
          )}

          <div className="mb-7 grid grid-cols-3 gap-2">
            {steps.map((label, index) => {
              const number = index + 1;
              const active = step >= number;

              return (
                <div key={label} className="min-w-0">
                  <div
                    className={`mb-2 h-1.5 rounded-full ${
                      active ? "bg-[#39FF14]" : "bg-[#20344D]"
                    }`}
                  />
                  <p
                    className={`truncate text-[10px] font-bold sm:text-xs ${
                      active ? "text-[#39FF14]" : "text-[#71849D]"
                    }`}
                  >
                    {number}. {label}
                  </p>
                </div>
              );
            })}
          </div>

          {step === 1 && (
            <div className="space-y-5">
              <form onSubmit={handleSendOtp} className="space-y-5">
                <div>
                  <label
                    htmlFor="register-email"
                    className="mb-2 block text-sm font-semibold text-[#F4F8FF]"
                  >
                    Email Address
                  </label>

                  <div className="flex min-h-12 items-center gap-3 rounded-xl border border-[#20344D] bg-[#070B14]/80 px-4 focus-within:border-[#27BFFF]">
                    <Mail size={18} className="shrink-0 text-[#71849D]" />

                    <input
                      id="register-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full min-w-0 bg-transparent py-3 text-sm text-white outline-none placeholder:text-[#71849D]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#39FF14] to-[#20E6A1] px-5 py-3 text-sm font-extrabold text-[#03120A] disabled:opacity-50"
                >
                  {loading ? "Sending OTP..." : "Send Verification Code"}
                </button>
              </form>

              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-[#20344D]" />
                <span className="text-xs text-[#71849D]">OR</span>
                <div className="h-px flex-1 bg-[#20344D]" />
              </div>

              <button
                type="button"
                onClick={handleGoogleSignup}
                disabled={loading}
                className="flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-[#29415F] bg-[#0D1727] px-5 py-3 text-sm font-bold text-white transition hover:border-[#27BFFF] disabled:opacity-50"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-sm font-black text-[#286BFF]">
                  G
                </span>
                {loading ? "Connecting..." : "Continue with Google"}
              </button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <div className="rounded-xl border border-[#20344D] bg-[#070B14]/70 p-4">
                <p className="text-xs text-[#9AADC5]">
                  Verification code sent to
                </p>
                <p className="mt-1 break-all text-sm font-bold text-white">
                  {email}
                </p>
              </div>

              <div>
                <label
                  htmlFor="register-otp"
                  className="mb-2 block text-sm font-semibold text-[#F4F8FF]"
                >
                  8-Digit Verification Code
                </label>

                <input
                  id="register-otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={8}
                  required
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, "").slice(0, 8))
                  }
                  placeholder="00000000"
                  className="min-h-14 w-full rounded-xl border border-[#20344D] bg-[#070B14]/80 px-4 text-center text-2xl font-bold tracking-[0.35em] text-white outline-none focus:border-[#27BFFF]"
                />
              </div>

              <button
                type="submit"
                disabled={loading || otp.length !== 8}
                className="flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#39FF14] to-[#20E6A1] px-5 py-3 text-sm font-extrabold text-[#03120A] disabled:opacity-50"
              >
                {loading ? "Verifying..." : "Verify Email"}
              </button>

              <button
                type="button"
                disabled={loading}
                onClick={handleSendOtp}
                className="w-full py-2 text-sm font-bold text-[#27BFFF] disabled:opacity-50"
              >
                Resend Verification Code
              </button>

              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setOtp("");
                  setError("");
                  setSuccess("");
                }}
                className="w-full text-xs text-[#9AADC5] hover:text-white"
              >
                Change email address
              </button>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleCompleteRegistration} className="space-y-5">
              <div className="flex items-center gap-2 rounded-xl border border-green-500/25 bg-green-500/10 p-3 text-sm text-green-300">
                <CheckCircle2 size={18} />
                {isAuthenticated
                  ? "Account verified. Complete your profile."
                  : "Email successfully verified"}
              </div>

              <div>
                <label
                  htmlFor="register-name"
                  className="mb-2 block text-sm font-semibold text-[#F4F8FF]"
                >
                  Full Name
                </label>

                <div className="flex min-h-12 items-center gap-3 rounded-xl border border-[#20344D] bg-[#070B14]/80 px-4 focus-within:border-[#27BFFF]">
                  <UserRound size={18} className="shrink-0 text-[#71849D]" />

                  <input
                    id="register-name"
                    type="text"
                    autoComplete="name"
                    required
                    minLength={2}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full min-w-0 bg-transparent py-3 text-sm text-white outline-none placeholder:text-[#71849D]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="register-password"
                  className="mb-2 block text-sm font-semibold text-[#F4F8FF]"
                >
                  Create Password
                </label>

                <div className="flex min-h-12 items-center gap-3 rounded-xl border border-[#20344D] bg-[#070B14]/80 px-4 focus-within:border-[#27BFFF]">
                  <LockKeyhole size={18} className="shrink-0 text-[#71849D]" />

                  <input
                    id="register-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full min-w-0 bg-transparent py-3 text-sm text-white outline-none placeholder:text-[#71849D]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="shrink-0 text-[#71849D] hover:text-white"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="register-confirm-password"
                  className="mb-2 block text-sm font-semibold text-[#F4F8FF]"
                >
                  Confirm Password
                </label>

                <input
                  id="register-confirm-password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Enter password again"
                  className="min-h-12 w-full rounded-xl border border-[#20344D] bg-[#070B14]/80 px-4 py-3 text-sm text-white outline-none placeholder:text-[#71849D] focus:border-[#27BFFF]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#39FF14] to-[#20E6A1] px-5 py-3 text-sm font-extrabold text-[#03120A] disabled:opacity-50"
              >
                {loading ? "Creating Account..." : "Create My Account"}
              </button>
            </form>
          )}

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm leading-5 text-red-300"
            >
              {error}
            </div>
          )}

          {success && (
            <div
              role="status"
              className="mt-5 rounded-xl border border-green-500/25 bg-green-500/10 p-3 text-sm leading-5 text-green-300"
            >
              {success}
            </div>
          )}

          <div className="mt-7 flex items-center justify-center gap-2 text-xs text-[#9AADC5]">
            <ShieldCheck size={16} className="text-[#39FF14]" />
            Secure email verification
          </div>

          <p className="mt-6 text-center text-sm text-[#9AADC5]">
            Already registered?{" "}
            <Link
              to="/login"
              className="font-bold text-[#39FF14] hover:underline"
            >
              Sign In
            </Link>
          </p>
        </section>

        <p className="mt-6 text-center text-xs text-[#71849D]">
          © {new Date().getFullYear()} SPL TradeX Pro. All rights reserved.
        </p>
      </div>
    </main>
  );
}
