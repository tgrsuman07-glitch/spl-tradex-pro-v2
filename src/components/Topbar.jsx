import React from "react";
import { Link } from "react-router-dom";
import { Bell, Menu, Search, CircleUserRound } from "lucide-react";

export default function Topbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex min-h-[76px] w-full items-center justify-between gap-2 border-b border-sky-300/10 bg-[#050A16]/96 px-3 py-2 shadow-[0_8px_30px_rgba(0,0,0,.2)] backdrop-blur-2xl sm:min-h-[84px] sm:gap-3 sm:px-5 md:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-2.5">
        <button type="button" onClick={onMenuClick} aria-label="Open navigation" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[.04] text-slate-300 transition hover:border-sky-300/40 hover:text-sky-200 active:scale-95 lg:hidden"><Menu size={20} /></button>
        <Link to="/" className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-sky-300/45 bg-gradient-to-br from-sky-500/30 to-blue-700/20 text-sky-200 shadow-[0_0_22px_rgba(39,191,255,.14)]"><span className="bg-gradient-to-br from-white via-sky-100 to-emerald-300 bg-clip-text text-[36px] font-black italic leading-none text-transparent">S</span></span>
          <span className="min-w-0">
            <span className="block truncate text-base font-black tracking-wide text-white sm:text-lg">SPL <span className="text-sky-300">TradeX Pro</span></span>
            <span className="mt-0.5 block truncate text-[11px] font-black tracking-[.2em] text-slate-500 sm:text-[11px]">TRADE · INVEST · GROW</span>
          </span>
        </Link>
        <Link to="/markets" className="ml-2 hidden min-w-0 items-center gap-2 rounded-xl border border-white/[.08] bg-white/[.035] px-3 py-2.5 transition hover:border-sky-300/30 sm:flex sm:w-44 md:w-60" aria-label="Search markets">
          <Search size={16} className="shrink-0 text-slate-500" /><span className="truncate text-xs text-slate-500">Search markets...</span>
        </Link>
      </div>
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <span className="hidden items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[.06] px-3 py-2 sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /><span className="text-[11px] font-bold text-slate-400">Trading Workspace</span></span>
        <Link to="/notifications" aria-label="Open notifications" title="Notifications" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[.04] text-slate-300 transition hover:border-sky-300/35 hover:text-sky-200"><Bell size={19} /></Link>
        <Link to="/profile" aria-label="Open profile" title="My Profile" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-300/25 bg-sky-400/10 text-sky-200 transition hover:border-sky-300/50"><CircleUserRound size={21} /></Link>
      </div>
    </header>
  );
}
