
import React from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Activity,
} from "lucide-react";

export default function StatCard({
  title,
  value,
  change,
  positive,
  icon: Icon,
  description,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="
        group relative min-w-0 overflow-hidden
        rounded-2xl border border-tradex-border
        bg-tradex-card p-4
        shadow-premium
        transition-all duration-300
        hover:border-tradex-electric/40
        sm:rounded-3xl sm:p-5
      "
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-12 -top-12 h-36 w-36
          rounded-full bg-tradex-blue/10
          blur-3xl transition-all duration-500
          group-hover:bg-tradex-electric/15
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-16 -left-10 h-28 w-28
          rounded-full bg-tradex-green/5 blur-3xl
        "
      />

      {/* Header */}
      <div className="relative flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-tradex-electric" />

            <p className="truncate text-xs font-semibold tracking-wide text-tradex-secondary sm:text-sm">
              {title}
            </p>
          </div>

          <h3 className="mt-4 break-words text-2xl font-black tracking-tight text-tradex-text sm:text-3xl">
            {value}
          </h3>
        </div>

        {/* Icon */}
        <div
          className="
            relative flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-2xl border border-tradex-electric/20
            bg-tradex-blue/10 text-tradex-electric
            transition-all duration-300
            group-hover:border-tradex-electric/40
            group-hover:bg-tradex-blue/15
            sm:h-12 sm:w-12
          "
        >
          {Icon ? (
            <Icon size={22} strokeWidth={1.9} />
          ) : (
            <Activity size={22} strokeWidth={1.9} />
          )}
        </div>
      </div>

      {/* Divider */}
      <div className="relative my-4 h-px bg-gradient-to-r from-tradex-border via-tradex-border/40 to-transparent" />

      {/* Footer */}
      <div className="relative flex min-w-0 flex-wrap items-center gap-2">
        {change && (
          <span
            className={`
              inline-flex max-w-full items-center gap-1
              rounded-full border px-2.5 py-1
              text-[10px] font-bold sm:text-xs
              ${
                positive
                  ? "border-tradex-success/20 bg-tradex-success/10 text-tradex-success"
                  : "border-tradex-danger/20 bg-tradex-danger/10 text-tradex-danger"
              }
            `}
          >
            {positive ? (
              <ArrowUpRight size={13} />
            ) : (
              <ArrowDownRight size={13} />
            )}

            <span className="truncate">{change}</span>
          </span>
        )}

        {description && (
          <p className="min-w-0 break-words text-[10px] leading-5 text-tradex-muted sm:text-xs">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );
}
