
import React from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  Menu,
  Search,
  ChevronDown,
  CircleUserRound,
  TrendingUp,
} from "lucide-react";

export default function Topbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between gap-3 border-b border-tradex-border/60 bg-tradex-background/90 px-3 backdrop-blur-2xl sm:h-[76px] sm:px-5 md:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-border bg-tradex-card text-tradex-secondary transition hover:border-tradex-electric/50 hover:text-white lg:hidden"
        >
          <Menu size={20} />
        </button>

        <div className="hidden min-w-0 items-center gap-2 rounded-xl border border-tradex-border/70 bg-tradex-card px-3 py-2.5 transition focus-within:border-tradex-electric sm:flex sm:w-56 md:w-72">
          <Search size={17} className="shrink-0 text-tradex-muted" />
          <input
            type="search"
            placeholder="Search markets..."
            aria-label="Search markets"
            className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-tradex-muted"
          />
          <span className="hidden rounded-md border border-tradex-border px-1.5 py-0.5 text-[10px] text-tradex-muted md:inline">
            /
          </span>
        </div>

        <div className="flex min-w-0 items-center gap-2 sm:hidden">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tradex-gradient">
            <TrendingUp size={19} className="text-white" />
          </div>

          <p className="truncate text-sm font-extrabold tracking-wide text-white">
            SPL <span className="text-tradex-electric">TradeX</span>
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <div className="hidden items-center gap-2 rounded-full border border-tradex-green/20 bg-tradex-green/5 px-3 py-2 text-xs font-bold text-tradex-green sm:flex">
          <span className="h-2 w-2 rounded-full bg-tradex-green shadow-green-glow" />
          Platform
        </div>

        <Link
          to="/notifications"
          aria-label="Open notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-tradex-border bg-tradex-card text-tradex-secondary transition hover:border-tradex-electric/50 hover:text-tradex-electric"
        >
          <Bell size={19} />
        </Link>

        <Link
          to="/profile"
          aria-label="Open profile"
          className="flex h-10 items-center gap-2 rounded-xl border border-tradex-border bg-tradex-card p-1.5 pr-2.5 transition hover:border-tradex-electric/50"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-tradex-blue/20 text-tradex-electric">
            <CircleUserRound size={18} />
          </div>

          <span className="hidden text-xs font-bold text-tradex-secondary sm:block">
            Account
          </span>

          <ChevronDown
            size={14}
            className="hidden text-tradex-muted sm:block"
          />
        </Link>
      </div>
    </header>
  );
}
