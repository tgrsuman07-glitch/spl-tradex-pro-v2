
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bell,
  Menu,
  Search,
  CircleUserRound,
  TrendingUp,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Topbar({ onMenuClick }) {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    if (signingOut) return;

    setSigningOut(true);

    try {
      await signOut();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Sign out failed:", error);
      setSigningOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between gap-2 border-b border-white/[0.07] bg-[#080D19]/90 px-3 shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-2xl sm:h-[76px] sm:gap-3 sm:px-5 md:px-6 lg:px-8">

      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-3">

        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-400 lg:hidden"
        >
          <Menu size={20} />
        </button>

        {/* Desktop Search */}
        <div className="hidden min-w-0 items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.035] px-3 py-2.5 transition-all focus-within:border-blue-400/40 focus-within:bg-blue-500/[0.04] sm:flex sm:w-56 md:w-72">
          <Search size={17} className="shrink-0 text-slate-500" />

          <input
            type="search"
            placeholder="Search markets..."
            aria-label="Search markets"
            className="w-full min-w-0 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
          />

          <span className="hidden rounded-md border border-white/10 px-1.5 py-0.5 text-[10px] text-slate-500 md:inline">
            /
          </span>
        </div>

        {/* Mobile Branding */}
        <div className="flex min-w-0 items-center gap-2 sm:hidden">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-gradient-to-br from-blue-500 to-blue-700 shadow-[0_0_18px_rgba(59,130,246,0.25)]">
            <TrendingUp size={19} className="text-white" />
          </div>

          <p className="truncate text-sm font-extrabold tracking-wide text-white">
            SPL <span className="text-blue-400">TradeX</span>
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">

        {/* Platform Status */}
        <div className="hidden items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-3 py-2 text-xs font-bold text-emerald-400 sm:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_9px_rgba(52,211,153,0.8)]" />
          Platform
        </div>

        {/* Notifications */}
        <Link
          to="/notifications"
          aria-label="Open notifications"
          title="Notifications"
          className="group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-blue-400"
        >
          <Bell size={19} className="transition-transform group-hover:scale-110" />
        </Link>

        {/* Profile Icon Only */}
        <Link
          to="/profile"
          aria-label="Open profile"
          title="My Profile"
          className="group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-gradient-to-br from-blue-500/15 to-emerald-400/[0.06] text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.08)] transition-all hover:border-blue-400/50 hover:shadow-[0_0_18px_rgba(59,130,246,0.22)]"
        >
          <CircleUserRound
            size={21}
            strokeWidth={1.9}
            className="transition-transform duration-200 group-hover:scale-110"
          />

          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#080D19] bg-emerald-400" />
        </Link>

        {/* Sign Out */}
        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          aria-label="Sign out"
          title="Sign out"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-400/15 bg-red-500/[0.04] text-red-400 transition-all hover:border-red-400/40 hover:bg-red-500/10 disabled:opacity-50"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
