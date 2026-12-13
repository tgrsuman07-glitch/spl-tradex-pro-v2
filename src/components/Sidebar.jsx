
import React from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  CandlestickChart,
  Eye,
  BriefcaseBusiness,
  Wallet,
  ClipboardList,
  Bell,
  BellRing,
  UserRound,
  Settings,
  X,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "Markets", path: "/markets", icon: CandlestickChart },
  { label: "Watchlist", path: "/watchlist", icon: Eye },
  { label: "Portfolio", path: "/portfolio", icon: BriefcaseBusiness },
  { label: "Wallet", path: "/wallet", icon: Wallet },
  { label: "Orders", path: "/orders", icon: ClipboardList },
  { label: "Price Alerts", path: "/price-alerts", icon: BellRing },
  { label: "Notifications", path: "/notifications", icon: Bell },
  { label: "Profile", path: "/profile", icon: UserRound },
  { label: "Settings", path: "/settings", icon: Settings },
];

function SidebarContent({ onClose }) {
  return (
    <div className="flex h-full flex-col bg-tradex-surface">
      <div className="flex items-center gap-3 border-b border-tradex-border/60 px-5 py-6">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-tradex-gradient shadow-blue-glow">
          <TrendingUp className="h-6 w-6 text-white" />
        </div>

        <div className="min-w-0 flex-1">
          <h1 className="truncate text-base font-extrabold tracking-wide text-white">
            SPL TRADEX
          </h1>
          <p className="text-[10px] font-semibold tracking-[0.25em] text-tradex-electric">
            PRO TRADING
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rounded-xl p-2 text-tradex-secondary transition hover:bg-tradex-elevated hover:text-white lg:hidden"
          aria-label="Close navigation"
        >
          <X size={20} />
        </button>
      </div>

      <div className="px-4 pb-2 pt-6">
        <p className="px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-tradex-muted">
          Workspace
        </p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 pb-5">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                [
                  "group relative flex min-h-12 items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200",
                  isActive
                    ? "bg-tradex-blue/15 text-tradex-electric shadow-glow"
                    : "text-tradex-secondary hover:bg-tradex-elevated hover:text-white",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="tradex-sidebar-active"
                      className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full bg-tradex-electric"
                      transition={{ duration: 0.2 }}
                    />
                  )}

                  <Icon
                    size={19}
                    strokeWidth={isActive ? 2.5 : 1.8}
                    className={
                      isActive
                        ? "text-tradex-electric"
                        : "text-tradex-muted group-hover:text-white"
                    }
                  />

                  <span className="min-w-0 flex-1 truncate">
                    {item.label}
                  </span>

                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-tradex-green shadow-green-glow" />
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-tradex-border/60 p-4">
        <div className="rounded-2xl border border-tradex-border/70 bg-tradex-elevated p-4">
          <div className="mb-2 flex items-center gap-2">
            <ShieldCheck size={17} className="text-tradex-green" />
            <span className="text-xs font-bold text-white">
              Platform Security
            </span>
          </div>

          <p className="text-[11px] leading-relaxed text-tradex-muted">
            Secure platform interface. Trading and financial services require
            authorized integrations.
          </p>

          <div className="mt-3 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-tradex-green" />
            <span className="text-[10px] font-semibold text-tradex-secondary">
              Interface Ready
            </span>
          </div>
        </div>

        <p className="mt-4 text-center text-[10px] text-tradex-muted">
          SPL TradeX Pro
        </p>
      </div>
    </div>
  );
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-tradex-border/60 bg-tradex-surface lg:block">
        <SidebarContent onClose={onClose} />
      </aside>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-50 cursor-default bg-black/70 backdrop-blur-sm lg:hidden"
            />

            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="fixed inset-y-0 left-0 z-[51] w-[min(82vw,320px)] overflow-hidden border-r border-tradex-border bg-tradex-surface shadow-2xl lg:hidden"
            >
              <SidebarContent onClose={onClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
