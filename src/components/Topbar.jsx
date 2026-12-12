
import React from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  Menu,
  Search,
  ChevronDown,
  CircleUserRound,
} from "lucide-react";

export default function Topbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-100 bg-white/85 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50 lg:hidden"
        >
          <Menu size={20} />
        </button>

        <div className="hidden items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 sm:flex sm:w-64">
          <Search size={17} className="text-slate-400" />
          <input
            type="search"
            placeholder="Search markets..."
            aria-label="Search markets"
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>

        <p className="text-sm font-bold text-slate-800 sm:hidden">
          SPL <span className="text-blue-600">TradeX</span>
        </p>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 sm:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Platform
        </div>

        <Link
          to="/notifications"
          aria-label="Open notifications"
          className="relative rounded-full border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
        >
          <Bell size={19} />
        </Link>

        <Link
          to="/profile"
          aria-label="Open profile"
          className="flex items-center gap-2 rounded-full border border-slate-200 p-1.5 pr-2.5 hover:bg-slate-50"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-700">
            <CircleUserRound size={19} />
          </div>

          <span className="hidden text-xs font-bold text-slate-700 sm:block">
            Account
          </span>

          <ChevronDown
            size={14}
            className="hidden text-slate-400 sm:block"
          />
        </Link>
      </div>
    </header>
  );
}
