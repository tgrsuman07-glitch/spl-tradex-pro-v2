
import React from "react";
import { motion } from "framer-motion";

export default function GlassButton({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  className = "",
}) {
  const variants = {
    primary:
      "bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 text-white shadow-blue-500/20",
    secondary:
      "border border-white/80 bg-white/70 text-slate-800 shadow-slate-300/30",
    success:
      "bg-gradient-to-br from-emerald-400 to-green-600 text-white shadow-emerald-500/20",
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      whileHover={disabled ? undefined : { y: -2 }}
      transition={{ duration: 0.2 }}
      className={`
        relative inline-flex min-h-12 items-center justify-center
        overflow-hidden rounded-2xl px-6 py-3
        text-sm font-bold tracking-wide
        shadow-lg backdrop-blur-xl
        transition-all duration-300
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant] || variants.primary}
        ${className}
      `}
    >
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/30 to-transparent" />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
