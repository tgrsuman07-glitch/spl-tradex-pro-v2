
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Home,
  Search,
  ShieldCheck,
  Activity,
} from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[var(--tx-bg)] px-4 py-10 text-[var(--tx-text)] transition-colors duration-300">
      {/* Background effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[var(--tx-blue)]/[0.12] blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[var(--tx-success)]/[0.09] blur-[100px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
        {/* Brand */}
        <Link
          to="/"
          className="inline-flex items-center gap-3 rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-card)] px-4 py-3 shadow-[var(--tx-shadow-card)] transition hover:border-[var(--tx-blue)]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--tx-blue)] to-[var(--tx-cyan)] text-lg font-black text-white shadow-lg">
            S
          </div>

          <div className="text-left">
            <p className="text-sm font-black tracking-[0.12em] text-[var(--tx-text)]">
              SPL TRADEX
            </p>

            <p className="text-[9px] font-bold tracking-[0.24em] text-[var(--tx-blue)]">
              PRO
            </p>
          </div>
        </Link>

        {/* 404 Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mt-12"
        >
          <div className="relative mx-auto flex h-52 w-full max-w-md items-center justify-center sm:h-64">
            <div className="absolute h-40 w-40 rounded-full border border-[var(--tx-blue)]/20 bg-[var(--tx-blue)]/[0.04] sm:h-52 sm:w-52" />

            <div className="absolute h-32 w-32 rounded-full border border-dashed border-[var(--tx-cyan)]/30 sm:h-44 sm:w-44" />

            <h1
              className="relative text-[105px] font-black leading-none tracking-tighter text-transparent sm:text-[150px]"
              style={{
                WebkitTextStroke: "2px var(--tx-blue)",
                textShadow: "0 0 35px var(--tx-blue)",
              }}
            >
              404
            </h1>

            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-[12%] top-[12%] flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--tx-blue)]/30 bg-[var(--tx-card)] text-[var(--tx-blue)] shadow-[var(--tx-shadow-card)]"
            >
              <Search size={22} />
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-[12%] left-[13%] flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--tx-success)]/25 bg-[var(--tx-card)] text-[var(--tx-success)]"
            >
              <Activity size={20} />
            </motion.div>
          </div>
        </motion.div>

        {/* Message */}
        <div className="mt-5">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[var(--tx-warning)]/25 bg-[var(--tx-warning)]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[var(--tx-warning)]">
            <span className="h-2 w-2 rounded-full bg-[var(--tx-warning)]" />
            Error 404 · Page not found
          </div>

          <h2 className="mt-6 text-2xl font-black tracking-tight text-[var(--tx-text)] sm:text-4xl">
            Oops! This page is missing.
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[var(--tx-secondary)]">
            The page you are looking for may have been moved,
            deleted or the link may be incorrect.
            Don't worry, your account is safe.
          </p>
        </div>

        {/* Navigation */}
        <div className="mx-auto mt-9 grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            to="/"
            className="tx-button-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-extrabold shadow-lg transition active:scale-[0.98]"
          >
            <Home size={17} />
            Back to Home
          </Link>

          <Link
            to="/markets"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[var(--tx-blue)]/30 bg-[var(--tx-blue)]/10 px-5 py-3 text-sm font-bold text-[var(--tx-blue)] transition hover:bg-[var(--tx-blue)]/15 active:scale-[0.98]"
          >
            Explore Markets
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Security Note */}
        <div className="mx-auto mt-9 flex max-w-md items-center justify-center gap-2 rounded-xl border border-[var(--tx-border)] bg-[var(--tx-card)] px-4 py-3 shadow-[var(--tx-shadow-card)]">
          <ShieldCheck
            size={17}
            className="shrink-0 text-[var(--tx-success)]"
          />

          <p className="text-[10px] leading-5 text-[var(--tx-secondary)] sm:text-xs">
            SPL TradeX Pro · Secure Trading Experience
          </p>
        </div>

        <div className="mt-7 flex items-center justify-center gap-2 text-[10px] text-[var(--tx-muted)]">
          <ArrowLeft size={12} />
          <span>You can safely return to the dashboard.</span>
        </div>

        <p className="mt-5 text-[10px] tracking-wider text-[var(--tx-muted)]">
          © {new Date().getFullYear()} SPL TRADEX PRO
        </p>
      </div>
    </main>
  );
}
