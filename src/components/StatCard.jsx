
import React from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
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
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.22 }}
      className="
        group relative min-w-0 overflow-hidden
        rounded-2xl border border-tradex-border/80
        bg-tradex-card p-4
        shadow-premium
        transition-colors duration-200
        hover:border-tradex-electric/40
        sm:rounded-3xl sm:p-5
      "
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-tradex-blue/10 blur-3xl transition group-hover:bg-tradex-electric/15"
      />

      <div className="relative flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold text-tradex-secondary sm:text-sm">
            {title}
          </p>

          <h3 className="mt-3 break-words text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {value}
          </h3>
        </div>

        {Icon && (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric sm:h-12 sm:w-12 sm:rounded-2xl">
            <Icon size={21} strokeWidth={2} />
          </div>
        )}
      </div>

      {(change || description) && (
        <div className="relative mt-4 flex min-w-0 flex-wrap items-center gap-2">
          {change && (
            <span
              className={`inline-flex max-w-full items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold sm:text-xs ${
                positive
                  ? "border-tradex-success/20 bg-tradex-success/10 text-tradex-success"
                  : "border-tradex-danger/20 bg-tradex-danger/10 text-tradex-danger"
              }`}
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
            <span className="min-w-0 break-words text-[11px] text-tradex-muted sm:text-xs">
              {description}
            </span>
          )}
        </div>
      )}
    </motion.div>
  );
}
