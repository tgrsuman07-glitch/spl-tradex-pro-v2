
import React from "react";
import { motion } from "framer-motion";

const variants = {
  primary:
    "from-blue-500/95 via-blue-600 to-indigo-600 text-white border-white/50 shadow-blue-500/25",
  secondary:
    "from-white/95 via-slate-50/90 to-blue-50/80 text-slate-800 border-white shadow-slate-300/30",
  success:
    "from-emerald-400 via-green-500 to-emerald-600 text-white border-white/50 shadow-emerald-500/25",
  danger:
    "from-rose-400 via-rose-500 to-red-600 text-white border-white/50 shadow-rose-500/25",
};

export default function GlassButton({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  className = "",
  fullWidth = false,
}) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      whileHover={disabled ? undefined : { y: -2, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={`
        relative isolate inline-flex min-h-12 items-center
        justify-center gap-2 overflow-hidden rounded-2xl
        border bg-gradient-to-br px-6 py-3
        text-sm font-bold tracking-wide
        shadow-[0_8px_22px_rgba(15,23,42,0.12)]
        backdrop-blur-2xl
        transition-shadow duration-300
        hover:shadow-[0_12px_28px_rgba(37,99,235,0.20)]
        disabled:cursor-not-allowed disabled:opacity-50
        ${fullWidth ? "w-full" : ""}
        ${variants[variant] || variants.primary}
        ${className}
      `}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white/45 via-white/10 to-transparent"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3 right-3 top-px h-px bg-white/90"
      />

      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
