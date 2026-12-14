
import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  House,
  CandlestickChart,
  BriefcaseBusiness,
  Wallet,
  UserRound,
} from "lucide-react";

const navigationItems = [
  {
    label: "Home",
    path: "/",
    icon: House,
    end: true,
  },
  {
    label: "Markets",
    path: "/markets",
    icon: CandlestickChart,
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
    label: "Profile",
    path: "/profile",
    icon: UserRound,
  },
];

export default function BottomNavigation() {
  return (
    <nav
      aria-label="Main mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-tradex-border/80 bg-tradex-background/95 px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] backdrop-blur-2xl lg:hidden"
    >
      <div className="mx-auto grid max-w-xl grid-cols-5 gap-1">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              aria-label={item.label}
              className="relative flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 outline-none transition-colors"
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="tradex-mobile-nav-active"
                      className="absolute inset-0 rounded-xl border border-tradex-electric/20 bg-tradex-blue/10"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  {isActive && (
                    <motion.span
                      layoutId="tradex-mobile-nav-indicator"
                      className="absolute -top-2 h-[3px] w-7 rounded-full bg-tradex-electric shadow-blue-glow"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  <span
                    className={`relative z-10 flex h-6 items-center justify-center transition-all duration-200 ${
                      isActive
                        ? "scale-110 text-tradex-electric"
                        : "text-tradex-muted"
                    }`}
                  >
                    <Icon
                      size={21}
                      strokeWidth={isActive ? 2.5 : 1.8}
                    />
                  </span>

                  <span
                    className={`relative z-10 max-w-full truncate text-[9px] font-bold tracking-wide sm:text-[10px] ${
                      isActive
                        ? "text-tradex-electric"
                        : "text-tradex-muted"
                    }`}
                  >
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
