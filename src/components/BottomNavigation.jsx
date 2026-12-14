import React from "react";
import { NavLink, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { House, CandlestickChart, Wallet, UserRound, TrendingUp } from "lucide-react";

const items = [
  { label: "Home", path: "/", icon: House, end: true },
  { label: "Markets", path: "/markets", icon: CandlestickChart },
  { label: "Wallet", path: "/wallet", icon: Wallet },
  { label: "Profile", path: "/profile", icon: UserRound },
];

export default function BottomNavigation() {
  return (
    <nav aria-label="Main mobile navigation" className="fixed bottom-0 left-0 right-0 z-40 border-t border-sky-300/15 bg-[#07101F]/95 px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2.5 shadow-[0_-12px_42px_rgba(0,0,0,.58),0_0_26px_rgba(24,200,255,.08)] backdrop-blur-2xl lg:hidden">
      <div className="mx-auto grid max-w-xl grid-cols-5 items-end gap-1">
        {items.slice(0,2).map((item) => {
          const Icon=item.icon;
          return <NavLink key={item.path} to={item.path} end={item.end} className="relative flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2.5">
            {({isActive})=><>
              {isActive && <motion.span layoutId="tradex-bottom-active" className="absolute inset-0 rounded-xl border border-sky-300/20 bg-sky-400/[.08]" />}
              <Icon size={22} className={`relative z-10 ${isActive?"text-sky-300":"text-slate-500"}`} />
              <span className={`relative z-10 text-[11px] font-extrabold ${isActive?"text-sky-200":"text-slate-500"}`}>{item.label}</span>
            </>}
          </NavLink>;
        })}
        <Link to="/markets" aria-label="Trade - open markets" className="relative -mt-7 flex min-w-0 flex-col items-center justify-center">
          <span className="flex h-[66px] w-[66px] items-center justify-center rounded-full border-[2.5px] border-emerald-300 bg-[radial-gradient(circle_at_35%_25%,#173E52,#071A2A_68%)] text-emerald-300 shadow-[0_0_0_5px_rgba(7,16,31,.96),0_0_34px_rgba(0,240,160,.52),0_0_65px_rgba(0,240,160,.18)]">
            <TrendingUp size={29} strokeWidth={2.5} />
          </span>
          <span className="mt-1 text-[11px] font-black tracking-wide text-emerald-300">TRADE</span>
        </Link>
        {items.slice(2).map((item) => {
          const Icon=item.icon;
          return <NavLink key={item.path} to={item.path} className="relative flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2">
            {({isActive})=><>
              {isActive && <motion.span layoutId="tradex-bottom-active" className="absolute inset-0 rounded-xl border border-sky-300/20 bg-sky-400/[.08]" />}
              <Icon size={20} className={`relative z-10 ${isActive?"text-sky-300":"text-slate-500"}`} />
              <span className={`relative z-10 text-[11px] font-extrabold ${isActive?"text-sky-200":"text-slate-500"}`}>{item.label}</span>
            </>}
          </NavLink>;
        })}
      </div>
    </nav>
  );
}
