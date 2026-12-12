
import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bell,
  BriefcaseBusiness,
  ChevronDown,
  CircleUserRound,
  Globe2,
  Menu,
  Search,
  ShieldCheck,
  Wallet,
} from "lucide-react";

function Dashboard() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-lg font-black text-white">
              S
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight">
                SPL <span className="text-blue-600">TradeX</span> Pro
              </h1>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                Trading workspace
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-7 text-sm font-medium text-slate-500 md:flex">
            <a href="#overview" className="text-slate-950">Overview</a>
            <a href="#markets" className="transition hover:text-blue-600">Markets</a>
            <a href="#portfolio" className="transition hover:text-blue-600">Portfolio</a>
          </div>

          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="rounded-full border border-slate-200 p-2.5">
              <Bell size={18} />
            </button>
            <button aria-label="Profile" className="rounded-full bg-slate-100 p-2.5">
              <CircleUserRound size={19} />
            </button>
          </div>
        </div>
      </header>

      <main id="overview" className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-slate-400">Trading overview</p>
            <h2 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">
              Welcome to TradeX Pro
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Your professional trading workspace.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600">
            <Globe2 size={16} />
            Base currency: USD
            <ChevronDown size={15} />
          </div>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="overflow-hidden rounded-[28px] bg-slate-950 p-6 text-white sm:p-9"
        >
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-slate-400">Platform status</p>
              <h3 className="mt-2 text-2xl font-bold">Your trading workspace</h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                The foundation of SPL TradeX Pro is being built. Market data,
                accounts and trading services will be integrated securely.
              </p>
            </div>
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white/10">
              <Activity size={30} className="text-emerald-400" />
            </div>
          </div>
        </motion.section>

        <section id="markets" className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { title: "Market Watch", detail: "Market data integration pending", icon: BarChart3 },
            { title: "Portfolio", detail: "Portfolio services pending", icon: BriefcaseBusiness },
            { title: "Wallet", detail: "Secure wallet setup pending", icon: Wallet },
            { title: "Security", detail: "Protected account architecture", icon: ShieldCheck },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Icon size={21} />
                </div>
                <h3 className="mt-5 font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{item.detail}</p>
                <div className="mt-5 flex items-center justify-between text-xs font-semibold text-slate-400">
                  <span>In development</span>
                  <ArrowUpRight size={16} />
                </div>
              </div>
            );
          })}
        </section>

        <section id="portfolio" className="mt-8 rounded-3xl border border-slate-200 p-6">
          <div className="flex items-center gap-3">
            <Search size={19} className="text-blue-600" />
            <h3 className="font-bold">Market data connection</h3>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Live prices and trading operations will appear here after verified
            market-data and broker integrations are configured.
          </p>
        </section>

        <footer className="py-8 text-center text-xs text-slate-400">
          SPL TradeX Pro · Platform foundation
        </footer>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
