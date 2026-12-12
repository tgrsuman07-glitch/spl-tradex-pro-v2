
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
      className="fixed bottom-3 left-3 right-3 z-[60] lg:hidden"
    >
      <div className="relative mx-auto flex max-w-lg items-center justify-around rounded-[28px] border border-white/90 bg-white/75 px-2 py-2 shadow-[0_12px_40px_rgba(15,23,42,0.14),inset_0_2px_8px_rgba(255,255,255,0.95)] backdrop-blur-2xl">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              aria-label={item.label}
              className="relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-1 py-2 text-slate-400 transition-colors"
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="tradex-active-tab"
                      className="absolute inset-0 rounded-2xl border border-white bg-gradient-to-br from-white via-blue-50 to-blue-100 shadow-[inset_0_2px_5px_rgba(255,255,255,0.95),0_4px_12px_rgba(37,99,235,0.12)]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  <span
                    className={`relative z-10 flex h-7 w-8 items-center justify-center rounded-xl transition ${
                      isActive
                        ? "text-blue-600"
                        : "text-slate-400"
                    }`}
                  >
                    <Icon size={21} strokeWidth={isActive ? 2.6 : 2} />
                  </span>

                  <span
                    className={`relative z-10 text-[10px] font-bold ${
                      isActive
                        ? "text-blue-700"
                        : "text-slate-500"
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
