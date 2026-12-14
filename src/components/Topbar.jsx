
import React from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  Menu,
  Search,
  CircleUserRound,
  TrendingUp,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Topbar({ onMenuClick }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between gap-2 border-b border-tradex-border bg-tradex-background/95 px-3 shadow-[0_8px_30px_rgba(0,0,0,0.07)] backdrop-blur-2xl sm:h-[76px] sm:gap-3 sm:px-5 md:px-6 lg:px-8">

      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-border bg-tradex-card text-tradex-secondary transition hover:border-tradex-blue/50 hover:text-tradex-electric active:scale-95 lg:hidden"
        >
          <Menu size={20} />
        </button>

        {/* Desktop Market Search */}
        <Link
          to="/markets"
          className="hidden min-w-0 items-center gap-2 rounded-xl border border-tradex-border bg-tradex-card px-3 py-2.5 transition hover:border-tradex-electric/50 sm:flex sm:w-56 md:w-72"
          aria-label="Open market explorer"
        >
          <Search
            size={17}
            className="shrink-0 text-tradex-muted"
          />

          <span className="min-w-0 flex-1 truncate text-sm text-tradex-muted">
            Search markets...
          </span>

          <span className="hidden rounded-md border border-tradex-border px-1.5 py-0.5 text-[10px] text-tradex-muted md:inline">
            ↗
          </span>
        </Link>

        {/* Mobile Brand */}
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2 sm:hidden"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-tradex-blue/30 bg-tradex-gradient shadow-blue-glow">
            <TrendingUp size={19} className="text-white" />
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-extrabold tracking-wide text-tradex-text">
              SPL <span className="text-tradex-electric">TradeX</span>
            </p>

            <p className="text-[9px] font-bold tracking-[0.2em] text-tradex-muted">
              PRO TRADING
            </p>
          </div>
        </Link>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">

        {/* Workspace Label */}
        <div className="hidden items-center gap-2 rounded-full border border-tradex-border bg-tradex-card px-3 py-2 sm:flex">
          <span className="h-2 w-2 rounded-full bg-tradex-electric" />

          <span className="text-[11px] font-bold tracking-wide text-tradex-secondary">
            Trading Workspace
          </span>
        </div>

        {/* Theme Switch */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
          title={`Switch to ${isDark ? "light" : "dark"} theme`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-border bg-tradex-card text-tradex-secondary transition hover:border-tradex-blue/50 hover:bg-tradex-blue/10 hover:text-tradex-electric active:scale-95"
        >
          {isDark ? (
            <Sun size={19} />
          ) : (
            <Moon size={19} />
          )}
        </button>

        {/* Notifications */}
        <Link
          to="/notifications"
          aria-label="Open notifications"
          title="Notifications"
          className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-border bg-tradex-card text-tradex-secondary transition hover:border-tradex-blue/50 hover:bg-tradex-blue/10 hover:text-tradex-electric active:scale-95"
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
          className="group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-blue/30 bg-tradex-blue/10 text-tradex-electric transition hover:border-tradex-blue/60 hover:shadow-blue-glow active:scale-95"
        >
          <CircleUserRound
            size={21}
            strokeWidth={1.9}
            className="transition-transform duration-200 group-hover:scale-110"
          />
        </Link>
      </div>
    </header>
  );
}
