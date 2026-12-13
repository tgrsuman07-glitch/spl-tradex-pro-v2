
import React from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  Menu,
  Search,
  CircleUserRound,
  TrendingUp,
  Sparkles,
} from "lucide-react";

export default function Topbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between gap-2 border-b border-tradex-border/60 bg-tradex-background/90 px-3 shadow-[0_8px_30px_rgba(0,0,0,0.2)] backdrop-blur-2xl sm:h-[76px] sm:gap-3 sm:px-5 md:px-6 lg:px-8">

      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-3">

        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-border bg-tradex-card text-tradex-secondary transition-all duration-200 hover:border-tradex-blue/50 hover:bg-tradex-blue/10 hover:text-tradex-electric active:scale-95 lg:hidden"
        >
          <Menu size={20} />
        </button>

        {/* Desktop Search */}
        <div className="hidden min-w-0 items-center gap-2 rounded-xl border border-tradex-border/70 bg-tradex-card/70 px-3 py-2.5 transition-all duration-200 focus-within:border-tradex-blue/60 focus-within:bg-tradex-card sm:flex sm:w-56 md:w-72">
          <Search
            size={17}
            className="shrink-0 text-tradex-muted"
          />

          <input
            type="search"
            placeholder="Search markets..."
            aria-label="Search markets"
            className="w-full min-w-0 bg-transparent text-sm text-tradex-text outline-none placeholder:text-tradex-muted"
          />

          <span className="hidden rounded-md border border-tradex-border px-1.5 py-0.5 text-[10px] text-tradex-muted md:inline">
            /
          </span>
        </div>

        {/* Mobile Brand */}
        <div className="flex min-w-0 items-center gap-2 sm:hidden">
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-tradex-blue/30 bg-tradex-gradient shadow-blue-glow">
            <TrendingUp size={19} className="text-white" />
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-extrabold tracking-wide text-white">
              SPL <span className="text-tradex-electric">TradeX</span>
            </p>
            <p className="text-[9px] font-bold tracking-[0.2em] text-tradex-muted">
              PRO TRADING
            </p>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">

        {/* Workspace Indicator */}
        <div className="hidden items-center gap-2 rounded-full border border-tradex-success/20 bg-tradex-success/[0.06] px-3 py-2 sm:flex">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tradex-success opacity-30" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-tradex-success" />
          </span>

          <span className="text-[11px] font-bold tracking-wide text-tradex-success">
            Workspace
          </span>
        </div>

        {/* Notifications */}
        <Link
          to="/notifications"
          aria-label="Open notifications"
          title="Notifications"
          className="group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-border bg-tradex-card text-tradex-secondary transition-all duration-200 hover:border-tradex-blue/50 hover:bg-tradex-blue/10 hover:text-tradex-electric active:scale-95"
        >
          <Bell
            size={19}
            className="transition-transform duration-200 group-hover:scale-110"
          />
        </Link>

        {/* Profile */}
        <Link
          to="/profile"
          aria-label="Open profile"
          title="My Profile"
          className="group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-blue/30 bg-gradient-to-br from-tradex-blue/15 to-tradex-success/[0.06] text-tradex-electric shadow-[0_0_15px_rgba(8,123,255,0.08)] transition-all duration-200 hover:border-tradex-blue/60 hover:shadow-blue-glow active:scale-95"
        >
          <CircleUserRound
            size={21}
            strokeWidth={1.9}
            className="transition-transform duration-200 group-hover:scale-110"
          />

          <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3 items-center justify-center rounded-full border-2 border-tradex-background bg-tradex-success">
            <Sparkles size={6} className="text-tradex-background" />
          </span>
        </Link>
      </div>
    </header>
  );
}
