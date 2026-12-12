
import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home,
  CandlestickChart,
  BriefcaseBusiness,
  Wallet,
  UserRound,
} from "lucide-react";

const navigation = [
  { label: "Home", path: "/", icon: Home },
  { label: "Markets", path: "/markets", icon: CandlestickChart },
  { label: "Portfolio", path: "/portfolio", icon: BriefcaseBusiness },
  { label: "Wallet", path: "/wallet", icon: Wallet },
  { label: "Profile", path: "/profile", icon: UserRound },
];

export default function BottomNavigation() {
  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 bottom-0 z-[60] px-2 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 lg:hidden"
    >
      <div className="relative mx-auto flex w-full max-w-lg items-center justify-around gap-1 rounded-[24px] border border-tradex-border/80 bg-tradex-surface/95 px-1.5 py-2 shadow-[0_-8px_35px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:rounded-[28px] sm:px-3">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              aria-label={item.label}
              className="relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-1 py-2 text-center"
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="tradex-active-tab"
                      className="absolute inset-0 rounded-2xl border border-tradex-electric/25 bg-tradex-blue/15 shadow-blue-glow"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  <span
                    className={`relative z-10 flex h-7 w-9 items-center justify-center rounded-xl transition-colors ${
                      isActive
                        ? "text-tradex-electric"
                        : "text-tradex-muted"
                    }`}
                  >
                    <Icon
                      size={21}
                      strokeWidth={isActive ? 2.6 : 1.9}
                    />
                  </span>

                  <span
                    className={`relative z-10 max-w-full truncate text-[10px] font-bold ${
                      isActive
                        ? "text-white"
                        : "text-tradex-muted"
                    }`}
                  >
                    {item.label}
                  </span>

                  {isActive && (
                    <motion.span
                      layoutId="tradex-active-indicator"
                      className="absolute -bottom-0.5 h-0.5 w-5 rounded-full bg-tradex-electric shadow-blue-glow"
                    />
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
