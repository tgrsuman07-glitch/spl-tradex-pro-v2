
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
    <main className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#020817] px-4 py-10 text-white">
      {/* Background effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#087BFF]/15 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#39FF14]/10 blur-[100px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
        {/* Brand */}
        <Link
          to="/"
          className="inline-flex items-center gap-3 rounded-2xl border border-[#123B65] bg-[#07152B]/80 px-4 py-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#087BFF] to-[#00B8FF] text-lg font-black text-white shadow-[0_0_25px_rgba(0,184,255,0.25)]">
            S
          </div>

          <div className="text-left">
            <p className="text-sm font-black tracking-[0.12em] text-white">
              SPL TRADEX
            </p>
            <p className="text-[9px] font-bold tracking-[0.24em] text-[#00B8FF]">
              PRO
            </p>
          </div>
        </Link>

        {/* 404 illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mt-12"
        >
          <div className="relative mx-auto flex h-52 w-full max-w-md items-center justify-center sm:h-64">
            <div className="absolute h-40 w-40 rounded-full border border-[#087BFF]/20 bg-[#087BFF]/5 sm:h-52 sm:w-52" />

            <div className="absolute h-32 w-32 rounded-full border border-dashed border-[#00B8FF]/30 sm:h-44 sm:w-44" />

            <h1 className="relative text-[105px] font-black leading-none tracking-tighter text-transparent sm:text-[150px]"
              style={{
                WebkitTextStroke: "2px #087BFF",
                textShadow: "0 0 35px rgba(0,184,255,0.2)",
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
              className="absolute right-[12%] top-[12%] flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00B8FF]/30 bg-[#071D38] text-[#00B8FF] shadow-[0_0_25px_rgba(0,184,255,0.15)]"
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
              className="absolute bottom-[12%] left-[13%] flex h-11 w-11 items-center justify-center rounded-xl border border-[#39FF14]/25 bg-[#071D28] text-[#39FF14]"
            >
              <Activity size={20} />
            </motion.div>
          </div>
        </motion.div>

        {/* Message */}
        <div className="mt-5">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/20 bg-[#F59E0B]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#F59E0B]">
            <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
            Error 404 · Page not found
          </div>

          <h2 className="mt-6 text-2xl font-black tracking-tight text-white sm:text-4xl">
            Oops! This page is missing.
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#A8B8CC]">
            The page you are looking for may have been moved,
            deleted or the link may be incorrect.
            Don't worry, your account is safe.
          </p>
        </div>

        {/* Actions */}
        <div className="mx-auto mt-9 grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            to="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#39FF14]/30 bg-[#39FF14] px-5 py-3 text-sm font-extrabold text-[#03110A] shadow-[0_0_25px_rgba(57,255,20,0.12)] transition hover:bg-[#55FF35] active:scale-[0.98]"
          >
            <Home size={17} />
            Back to Home
          </Link>

          <Link
            to="/markets"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#00B8FF]/30 bg-[#087BFF]/10 px-5 py-3 text-sm font-bold text-[#00B8FF] transition hover:bg-[#087BFF]/20 active:scale-[0.98]"
          >
            Explore Markets
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* Security note */}
        <div className="mx-auto mt-9 flex max-w-md items-center justify-center gap-2 rounded-xl border border-[#123B65]/70 bg-[#07152B]/70 px-4 py-3">
          <ShieldCheck size={17} className="shrink-0 text-[#22C55E]" />
          <p className="text-[10px] leading-5 text-[#A8B8CC] sm:text-xs">
            SPL TradeX Pro · Secure Trading Experience
          </p>
        </div>

        <div className="mt-7 flex items-center justify-center gap-2 text-[10px] text-[#71839B]">
          <ArrowLeft size={12} />
          <span>You can safely return to the dashboard.</span>
        </div>

        <p className="mt-5 text-[10px] tracking-wider text-[#71839B]">
          © {new Date().getFullYear()} SPL TRADEX PRO
        </p>
      </div>
    </main>
  );
}
