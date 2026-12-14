
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  BriefcaseBusiness,
  TrendingUp,
  Wallet,
  PieChart,
  Clock3,
  ShieldCheck,
  Search,
  Activity,
  ArrowUpRight,
  CandlestickChart,
  History,
  Layers3,
  CircleDollarSign,
  LockKeyhole,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading.jsx";
import StatCard from "../components/StatCard.jsx";

const tabs = [
  { id: "overview", label: "Overview", icon: PieChart },
  { id: "holdings", label: "Holdings", icon: Layers3 },
  { id: "activity", label: "Activity", icon: History },
];

const panelClass =
  "min-w-0 rounded-2xl border border-tradex-border bg-tradex-card shadow-premium sm:rounded-3xl";

const actionClass =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-bold transition active:scale-[0.98] sm:text-sm";

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [search, setSearch] = useState("");

  // Verified broker holdings will be connected later.
  const holdings = useMemo(() => [], []);

  const filteredHoldings = holdings.filter((item) =>
    `${item.name} ${item.symbol}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  return (
    <div className="min-w-0 space-y-7 pb-10 sm:space-y-9">

      <SectionHeading
        eyebrow="Investment command center"
        title="My Portfolio"
        description="Your investment overview, holdings and portfolio activity."
        action={
          <Link
            to="/markets"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-tradex-electric/25 bg-tradex-blue/10 px-4 py-3 text-xs font-bold text-tradex-electric transition hover:bg-tradex-blue/20"
          >
            <CandlestickChart size={16} />
            Explore Markets
          </Link>
        }
      />

      {/* Main Portfolio Card */}
      <section className="relative isolate min-w-0 overflow-hidden rounded-3xl border border-tradex-electric/25 bg-gradient-to-br from-tradex-card via-tradex-elevated to-tradex-background p-5 shadow-premium sm:p-7">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-tradex-blue/15 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-16 -z-10 h-48 w-48 rounded-full bg-tradex-green/10 blur-3xl"
        />

        <div className="relative">

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-bold text-tradex-secondary">
              <BriefcaseBusiness
                size={18}
                className="text-tradex-electric"
              />
              Portfolio valuation
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-tradex-warning/25 bg-tradex-warning/10 px-3 py-1.5 text-[10px] font-bold text-tradex-warning">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              Broker not connected
            </span>
          </div>

          <div className="mt-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-tradex-muted">
              Total portfolio value
            </p>

            <h2 className="mt-2 break-words text-3xl font-black tracking-tight text-tradex-text sm:text-5xl">
              Not available
            </h2>

            <p className="mt-3 max-w-lg text-xs leading-6 text-tradex-secondary sm:text-sm">
              Your verified investment balance will appear
              here after authorized broker integration.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">

            {[
              {
                label: "Invested Capital",
                icon: Wallet,
              },
              {
                label: "Unrealized P&L",
                icon: TrendingUp,
              },
              {
                label: "Available Assets",
                icon: Layers3,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-tradex-border bg-tradex-background/50 p-4"
                >
                  <div className="flex items-center gap-2 text-tradex-secondary">
                    <Icon
                      size={17}
                      className="text-tradex-electric"
                    />

                    <span className="text-xs font-semibold">
                      {item.label}
                    </span>
                  </div>

                  <p className="mt-4 text-base font-extrabold text-tradex-text">
                    Not available
                  </p>

                  <p className="mt-1 text-[10px] text-tradex-muted">
                    Awaiting verified data
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* Analytics */}
      <section className="space-y-4">

        <SectionHeading
          eyebrow="Portfolio analytics"
          title="Performance overview"
          description="Your verified investment statistics."
        />

        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Total Holdings"
            value="Not available"
            description="Broker data pending"
            icon={BriefcaseBusiness}
          />

          <StatCard
            title="Total Returns"
            value="Not available"
            description="Verified trade history pending"
            icon={TrendingUp}
          />

          <StatCard
            title="Asset Allocation"
            value="Not available"
            description="Portfolio data pending"
            icon={PieChart}
          />

          <StatCard
            title="Portfolio Activity"
            value="Not available"
            description="Transaction data pending"
            icon={Activity}
          />

        </div>
      </section>

      {/* Portfolio Workspace */}
      <section className={`${panelClass} overflow-hidden`}>

        <div className="border-b border-tradex-border p-4 sm:p-5">

          <div className="flex flex-wrap items-center justify-between gap-3">

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-electric">
                Investment workspace
              </p>

              <h2 className="mt-1 text-lg font-extrabold text-tradex-text">
                Portfolio details
              </h2>
            </div>

            <span className="rounded-full border border-tradex-border bg-tradex-elevated px-3 py-1.5 text-[10px] font-bold text-tradex-secondary">
              Secure account view
            </span>

          </div>

          <div
            role="tablist"
            aria-label="Portfolio sections"
            className="mt-5 flex gap-2 overflow-x-auto pb-1"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border px-4 py-3 text-xs font-bold transition ${
                    isActive
                      ? "border-tradex-electric/30 bg-tradex-blue/10 text-tradex-electric"
                      : "border-tradex-border bg-tradex-elevated text-tradex-secondary hover:border-tradex-electric/30"
                  }`}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-4 sm:p-6">

          <AnimatePresence mode="wait">

            {/* Overview */}
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="flex min-h-[270px] flex-col items-center justify-center rounded-2xl border border-dashed border-tradex-border bg-tradex-elevated/40 px-5 py-10 text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
                  <PieChart size={30} />
                </div>

                <h3 className="mt-5 text-lg font-extrabold text-tradex-text">
                  Your portfolio overview
                </h3>

                <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-tradex-secondary sm:text-sm">
                  Portfolio valuation, allocation charts,
                  investment distribution and verified
                  performance analytics will appear here.
                </p>

                <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-tradex-warning/20 bg-tradex-warning/10 px-4 py-2 text-[10px] font-bold text-tradex-warning">
                  <Clock3 size={14} />
                  Broker connection pending
                </span>
              </motion.div>
            )}

            {/* Holdings */}
            {activeTab === "holdings" && (
              <motion.div
                key="holdings"
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="min-w-0"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

                  <div>
                    <h3 className="font-extrabold text-tradex-text">
                      Your Holdings
                    </h3>

                    <p className="mt-1 text-xs text-tradex-secondary">
                      Verified investment assets.
                    </p>
                  </div>

                  <div className="relative w-full sm:max-w-64">
                    <Search
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-tradex-muted"
                    />

                    <input
                      type="search"
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Search holdings..."
                      aria-label="Search holdings"
                      className="h-11 w-full rounded-xl border border-tradex-border bg-tradex-elevated pl-9 pr-3 text-sm text-tradex-text outline-none placeholder:text-tradex-muted focus:border-tradex-electric focus:ring-2 focus:ring-tradex-electric/15"
                    />
                  </div>
                </div>

                {filteredHoldings.length === 0 && (
                  <div className="mt-5 flex min-h-[240px] flex-col items-center justify-center rounded-2xl border border-dashed border-tradex-border bg-tradex-elevated/40 px-5 py-10 text-center">

                    <Layers3
                      size={32}
                      className="text-tradex-muted"
                    />

                    <h3 className="mt-4 font-extrabold text-tradex-text">
                      No verified holdings yet
                    </h3>

                    <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-tradex-secondary">
                      Your assets will appear after secure
                      broker integration and verified trade
                      execution.
                    </p>

                    <Link
                      to="/markets"
                      className="mt-5 inline-flex items-center gap-2 rounded-xl border border-tradex-electric/25 bg-tradex-blue/10 px-4 py-3 text-xs font-bold text-tradex-electric"
                    >
                      Explore Markets
                      <ArrowUpRight size={15} />
                    </Link>

                  </div>
                )}
              </motion.div>
            )}

            {/* Activity */}
            {activeTab === "activity" && (
              <motion.div
                key="activity"
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="flex min-h-[270px] flex-col items-center justify-center rounded-2xl border border-dashed border-tradex-border bg-tradex-elevated/40 px-5 py-10 text-center"
              >
                <History
                  size={32}
                  className="text-tradex-muted"
                />

                <h3 className="mt-4 font-extrabold text-tradex-text">
                  Portfolio activity
                </h3>

                <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-tradex-secondary">
                  Verified deposits, withdrawals, executed
                  trades and investment changes will appear
                  here.
                </p>

                <span className="mt-5 rounded-full border border-tradex-warning/20 bg-tradex-warning/10 px-4 py-2 text-[10px] font-bold text-tradex-warning">
                  Activity integration pending
                </span>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">

        <Link
          to="/markets"
          className={`${actionClass} border-tradex-green/30 bg-tradex-green text-[#03110A] shadow-green-glow hover:brightness-110`}
        >
          <CandlestickChart size={17} />
          Explore Markets
          <ArrowUpRight size={16} />
        </Link>

        <Link
          to="/orders"
          className={`${actionClass} border-tradex-electric/25 bg-tradex-blue/10 text-tradex-electric hover:bg-tradex-blue/20`}
        >
          <History size={17} />
          View Order History
          <ArrowUpRight size={16} />
        </Link>

      </section>

      {/* Security */}
      <section className={`${panelClass} p-4 sm:p-5`}>

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-tradex-success/20 bg-tradex-success/10 text-tradex-success">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h3 className="font-extrabold text-tradex-text">
              Portfolio protection
            </h3>

            <p className="mt-1 text-[10px] text-tradex-success">
              Verified data only
            </p>
          </div>

          <LockKeyhole
            size={18}
            className="ml-auto text-tradex-muted"
          />

        </div>

        <p className="mt-4 text-xs leading-6 text-tradex-secondary sm:text-sm">
          Portfolio balances, holdings and profit/loss
          figures must come from verified transaction
          records and authorized broker data. SPL TradeX Pro
          does not display invented balances or returns.
        </p>

      </section>

      <p className="text-center text-[10px] text-tradex-muted">
        SPL TradeX Pro · Secure portfolio workspace
      </p>

    </div>
  );
}
