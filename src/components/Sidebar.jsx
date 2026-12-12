
import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  TrendingUp,
  BriefcaseBusiness,
  Wallet,
  ArrowLeftRight,
  Settings,
  ShieldCheck,
  X,
  Bookmark,
  Bell,
  UserRound,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "Markets", path: "/markets", icon: TrendingUp },
  { label: "Watchlist", path: "/watchlist", icon: Bookmark },
  { label: "Portfolio", path: "/portfolio", icon: BriefcaseBusiness },
  { label: "Wallet", path: "/wallet", icon: Wallet },
  { label: "Orders", path: "/orders", icon: ArrowLeftRight },
  { label: "Notifications", path: "/notifications", icon: Bell },
  { label: "Profile", path: "/profile", icon: UserRound },
  { label: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar({ open = false, onClose }) {
  return (
    <>
      {open && (
        <button
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white p-5 transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-lg font-black text-white">
              S
            </div>

            <div>
              <h2 className="font-extrabold text-slate-900">
                SPL <span className="text-blue-600">TradeX</span>
              </h2>

              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Professional
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
          Workspace
        </p>

        <nav className="flex-1 space-y-1 overflow-y-auto">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? "bg-blue-50 text-blue-700 shadow-sm"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  }`
                }
              >
                <Icon size={19} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
          <div className="mb-2 flex items-center gap-2 text-blue-700">
            <ShieldCheck size={18} />
            <span className="text-xs font-bold">
              Account Security
            </span>
          </div>

          <p className="text-xs leading-5 text-slate-500">
            Keep your account protected with secure sign-in practices.
          </p>
        </div>
      </aside>
    </>
  );
}
