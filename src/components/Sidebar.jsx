
import React from "react";
import { NavLink, Link } from "react-router-dom";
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
  Handshake,
  ArrowUpRight,
  Activity,
  ChevronRight,
} from "lucide-react";

const navigation = [
  {
    label: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    label: "Markets",
    path: "/markets",
    icon: CandlestickChart,
  },
  {
    label: "Watchlist",
    path: "/watchlist",
    icon: Eye,
  },
  {
    label: "Portfolio",
    path: "/portfolio",
    icon: BriefcaseBusiness,
  },
  {
    label: "Wallet",
    path: "/wallet",
    icon: Wallet,
  },
  {
    label: "Orders",
    path: "/orders",
    icon: ClipboardList,
  },
  {
    label: "Price Alerts",
    path: "/price-alerts",
    icon: BellRing,
  },
  {
    label: "Notifications",
    path: "/notifications",
    icon: Bell,
  },
];

const accountNavigation = [
  {
    label: "Profile",
    path: "/profile",
    icon: UserRound,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

function SidebarBrand({ onClose }) {
  return (
    <div className="relative border-b border-tradex-border/60 px-5 py-6">
      <div className="flex items-center gap-3">
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-tradex-electric/30 bg-gradient-to-br from-tradex-blue to-[#064A9E] shadow-blue-glow">
          <TrendingUp
            size={26}
            strokeWidth={2.5}
            className="text-white"
          />

          <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-tradex-surface bg-tradex-green" />
        </div>

        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[17px] font-black tracking-[0.08em] text-white">
            SPL TRADEX
          </h1>

          <div className="mt-1 flex items-center gap-1.5">
            <span className="h-px w-5 bg-tradex-electric" />

            <p className="text-[9px] font-extrabold tracking-[0.32em] text-tradex-electric">
              PRO TRADING
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation"
          className="rounded-xl p-2 text-tradex-secondary transition hover:bg-tradex-elevated hover:text-white lg:hidden"
        >
          <X size={20} />
        </button>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-5 right-5 h-px bg-gradient-to-r from-transparent via-tradex-electric/30 to-transparent" />
    </div>
  );
}

function NavigationItem({ item, onClose }) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      end={item.path === "/"}
      onClick={onClose}
      className="group block"
    >
      {({ isActive }) => (
        <div
          className={[
            "relative flex min-h-[49px] items-center gap-3 overflow-hidden rounded-xl px-3.5 py-3 transition-all duration-200",
            isActive
              ? "border border-tradex-electric/20 bg-gradient-to-r from-tradex-blue/20 via-tradex-blue/10 to-transparent text-white shadow-glow"
              : "border border-transparent text-tradex-secondary hover:border-tradex-border/70 hover:bg-tradex-elevated/80 hover:text-white",
          ].join(" ")}
        >
          {isActive && (
            <motion.span
              layoutId="tradex-sidebar-active"
              className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-tradex-electric shadow-blue-glow"
              transition={{
                type: "spring",
                stiffness: 380,
                damping: 30,
              }}
            />
          )}

          <div
            className={[
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-200",
              isActive
                ? "bg-tradex-blue/20 text-tradex-electric"
                : "bg-white/[0.025] text-tradex-muted group-hover:bg-tradex-blue/10 group-hover:text-tradex-electric",
            ].join(" ")}
          >
            <Icon
              size={19}
              strokeWidth={isActive ? 2.4 : 1.8}
            />
          </div>

          <span
            className={[
              "min-w-0 flex-1 truncate text-[13px] tracking-wide",
              isActive ? "font-extrabold" : "font-semibold",
            ].join(" ")}
          >
            {item.label}
          </span>

          {isActive ? (
            <span className="h-2 w-2 shrink-0 rounded-full bg-tradex-green shadow-green-glow" />
          ) : (
            <ChevronRight
              size={15}
              className="shrink-0 text-transparent transition group-hover:translate-x-0.5 group-hover:text-tradex-muted"
            />
          )}
        </div>
      )}
    </NavLink>
  );
}

function SidebarSection({
  title,
  items,
  onClose,
}) {
  return (
    <section className="mb-6">
      <div className="mb-2.5 flex items-center justify-between px-3">
        <p className="text-[9px] font-extrabold uppercase tracking-[0.24em] text-tradex-muted">
          {title}
        </p>

        <span className="h-px w-8 bg-tradex-border/70" />
      </div>

      <div className="space-y-1">
        {items.map((item) => (
          <NavigationItem
            key={item.path}
            item={item}
            onClose={onClose}
          />
        ))}
      </div>
    </section>
  );
}

function SecurityCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-tradex-success/20 bg-gradient-to-br from-tradex-success/[0.09] via-tradex-card to-tradex-surface p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-tradex-success/[0.08] blur-2xl"
      />

      <div className="relative">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-tradex-success/20 bg-tradex-success/10">
            <ShieldCheck
              size={19}
              className="text-tradex-success"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-xs font-extrabold text-white">
              Security Center
            </h3>

            <p className="mt-0.5 text-[9px] font-semibold text-tradex-success">
              SECURITY FIRST
            </p>
          </div>
        </div>

        <p className="mt-3 text-[10px] leading-[1.7] text-tradex-secondary">
          Your platform prioritizes secure access and authorized
          financial integrations.
        </p>

        <div className="mt-3 flex items-center gap-2 border-t border-tradex-border/50 pt-3">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-tradex-success opacity-30" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-tradex-success" />
          </span>

          <span className="text-[9px] font-bold tracking-wide text-tradex-secondary">
            PLATFORM INTERFACE READY
          </span>
        </div>
      </div>
    </div>
  );
}

function PartnerLogin() {
  return (
    <Link
      to="/partner-login"
      className="group flex min-h-[48px] items-center gap-3 rounded-xl border border-tradex-gold/20 bg-gradient-to-r from-tradex-gold/[0.09] to-transparent px-3.5 py-3 transition-all duration-200 hover:border-tradex-gold/40 hover:from-tradex-gold/[0.15]"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-tradex-gold/20 bg-tradex-gold/10 text-tradex-gold">
        <Handshake size={19} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-extrabold text-white">
          Partner Login
        </p>

        <p className="mt-0.5 text-[9px] text-tradex-muted">
          Partner access portal
        </p>
      </div>

      <ArrowUpRight
        size={16}
        className="shrink-0 text-tradex-gold transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </Link>
  );
}

function SidebarContent({ onClose }) {
  return (
    <div className="flex h-full flex-col overflow-hidden bg-tradex-surface">

      {/* Brand */}
      <SidebarBrand onClose={onClose} />

      {/* Workspace Navigation */}
      <div className="flex-1 overflow-y-auto overscroll-contain px-3 pb-4 pt-6">
        <SidebarSection
          title="Trading Workspace"
          items={navigation}
          onClose={onClose}
        />

        <SidebarSection
          title="Account Management"
          items={accountNavigation}
          onClose={onClose}
        />

        {/* Security */}
        <div className="mt-5">
          <SecurityCard />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="shrink-0 border-t border-tradex-border/60 bg-tradex-background/40 p-4">

        {/* Partner Login at Bottom */}
        <PartnerLogin />

        <div className="mt-4 flex items-center justify-between px-1">
          <div>
            <p className="text-[10px] font-extrabold tracking-wide text-white">
              SPL TradeX Pro
            </p>

            <p className="mt-1 text-[9px] text-tradex-muted">
              Professional Trading Platform
            </p>
          </div>

          <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-tradex-border/70 bg-tradex-elevated text-tradex-electric">
            <Activity size={15} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-tradex-border/60 bg-tradex-surface shadow-[12px_0_45px_rgba(0,0,0,0.12)] lg:block">
        <SidebarContent onClose={onClose} />
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {open && (
          <>
            {/* Overlay */}
            <motion.button
              type="button"
              aria-label="Close navigation overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-50 cursor-default bg-black/75 backdrop-blur-[3px] lg:hidden"
            />

            {/* Drawer */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{
                type: "spring",
                stiffness: 320,
                damping: 32,
              }}
              className="fixed inset-y-0 left-0 z-[51] w-[min(84vw,320px)] overflow-hidden border-r border-tradex-border/70 bg-tradex-surface shadow-2xl lg:hidden"
            >
              <SidebarContent onClose={onClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
