
import React from "react";
import { motion } from "framer-motion";

const variants = {
  primary:
    "from-[#39FF14] to-[#22C55E] text-[#04110A] border-[#39FF14]/50 shadow-[0_5px_22px_rgba(57,255,20,0.18)]",

  secondary:
    "from-[#087BFF] to-[#00B8FF] text-white border-[#00B8FF]/50 shadow-[0_5px_22px_rgba(0,184,255,0.18)]",

  success:
    "from-[#22C55E] to-[#16A34A] text-white border-green-400/40",

  danger:
    "from-[#EF4444] to-[#DC2626] text-white border-red-400/40",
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
      whileTap={disabled ? undefined : { scale: 0.97 }}
      whileHover={disabled ? undefined : { y: -1 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 24,
      }}
      className={`
        relative isolate inline-flex min-h-12
        items-center justify-center gap-2
        overflow-hidden rounded-2xl
        border bg-gradient-to-br
        px-5 py-3 sm:px-6
        text-sm font-bold tracking-wide
        shadow-lg backdrop-blur-xl
        transition-all duration-200
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-tradex-electric
        focus-visible:ring-offset-2
        focus-visible:ring-offset-tradex-background
        disabled:cursor-not-allowed
        disabled:opacity-45
        disabled:shadow-none
        ${fullWidth ? "w-full" : ""}
        ${variants[variant] || variants.primary}
        ${className}
      `}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-white/25 via-transparent to-black/10"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3 right-3 top-px h-px bg-white/40"
      />

      <span className="relative z-10">
        {children}
      </span>
    </motion.button>
  );
}
