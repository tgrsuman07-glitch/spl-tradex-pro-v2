
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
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
} from "lucide-react";

import SectionHeading from "../components/SectionHeading.jsx";
import StatCard from "../components/StatCard.jsx";

const tabs = [
  { id: "overview", label: "Overview", icon: PieChart },
  { id: "holdings", label: "Holdings", icon: Layers3 },
  { id: "activity", label: "Activity", icon: History },
];

const panelClass =
  "min-w-0 rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

const actionClass =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs font-bold transition active:scale-[0.98] sm:text-sm";

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [search, setSearch] = useState("");

  // Real holdings will be connected to verified broker data.
  const holdings = useMemo(() => [], []);

  const filteredHoldings = holdings.filter((item) =>
    `${item.name} ${item.symbol}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  return (
    <div className="min-w-0 space-y-7 pb-6 sm:space-y-9">

      {/* Header */}
      <SectionHeading
        eyebrow="Investment command center"
        title="My Portfolio"
        description="Track your holdings, investment performance and portfolio activity."
        action={
          <Link
            to="/markets"
            className="inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-xl border border-tradex-electric/25 bg-tradex-blue/10 px-4 py-3 text-xs font-bold text-tradex-electric transition hover:bg-tradex-blue/20 sm:text-sm"
          >
            <CandlestickChart size={16} />
            Explore Markets
          </Link>
        }
      />

      {/* Portfolio Summary */}
      <section className="relative isolate min-w-0 overflow-hidden rounded-3xl border border-tradex-electric/25 bg-gradient-to-br from-[#0B2850] via-[#071A35] to-[#061226] p-5 shadow-blue-glow sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-16 -z-10 h-48 w-48 rounded-full bg-tradex-blue/20 blur-3xl"
        />

        <div className="relative min-w-0">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2 text-sm font-bold text-tradex-secondary">
              <BriefcaseBusiness
                size={18}
                className="shrink-0 text-tradex-electric"
              />
              <span>Total Portfolio Value</span>
            </div>

            <span className="rounded-full border border-tradex-warning/20 bg-tradex-warning/10 px-3 py-1.5 text-[9px] font-bold text-tradex-warning sm:text-[10px]">
              Account not connected
            </span>
          </div>

          <div className="mt-5">
            <p className="break-words text-3xl font-black tracking-tight text-white sm:text-4xl">
              Not available
            </p>

            <p className="mt-2 text-xs leading-5 text-tradex-secondary">
              Your verified portfolio balance will appear here.
            </p>
          </div>

          <div className="mt-6 grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { label: "Invested Capital", icon: Wallet },
              { label: "Unrealized P&L", icon: TrendingUp },
              { label: "Available Assets", icon: Layers3 },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="min-w-0 rounded-2xl border border-tradex-electric/15 bg-tradex-background/40 p-4 backdrop-blur-xl"
                >
                  <div className="flex min-w-0 items-center gap-2 text-tradex-secondary">
                    <Icon
                      size={16}
                      className="shrink-0 text-tradex-electric"
                    />

                    <span className="text-xs font-semibold">
                      {item.label}
                    </span>
                  </div>

                  <p className="mt-3 break-words text-sm font-extrabold text-white">
                    Not available
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Statistics */}
      <section className="min-w-0">
        <SectionHeading
          eyebrow="Portfolio analytics"
          title="Performance overview"
          description="Verified portfolio statistics will appear after account integration."
        />

        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          <StatCard
            title="Total Holdings"
            value="Not available"
            description="Verified asset records pending"
            icon={BriefcaseBusiness}
          />

          <StatCard
            title="Total Returns"
            value="Not available"
            description="Trade history required"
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
            description="Transaction records pending"
            icon={Activity}
          />
        </div>
      </section>

      {/* Portfolio Navigation */}
      <section className={`${panelClass} p-3 sm:p-5`}>
        <div
          role="tablist"
          aria-label="Portfolio sections"
          className="flex min-w-0 gap-2 overflow-x-auto pb-1"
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
                    ? "border-tradex-green/30 bg-tradex-green text-[#03110A] shadow-green-glow"
                    : "border-tradex-border bg-tradex-elevated text-tradex-secondary hover:border-tradex-electric/40 hover:text-white"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Overview */}
        {activeTab === "overview" && (
          <motion.div
            key="overview"
            role="tabpanel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 flex min-w-0 flex-col items-center rounded-2xl border border-dashed border-tradex-border bg-tradex-elevated/40 px-5 py-12 text-center"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
              <PieChart size={30} />
            </div>

            <h3 className="mt-4 text-lg font-extrabold text-white">
              Portfolio overview
            </h3>

            <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-tradex-secondary sm:text-sm">
              Your verified portfolio value, asset allocation,
              performance chart and investment distribution
              will appear here after account integration.
            </p>

            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-tradex-warning/20 bg-tradex-warning/10 px-4 py-2 text-[10px] font-bold text-tradex-warning sm:text-xs">
              <Clock3 size={15} />
              Data connection pending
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
            className="mt-5 min-w-0"
          >
            <div className="flex min-w-0 flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <h3 className="font-extrabold text-white">
                  Your Holdings
                </h3>

                <p className="mt-1 text-xs text-tradex-secondary">
                  Your verified investment assets.
                </p>
              </div>

              <div className="relative w-full min-w-0 sm:max-w-64">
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
                  className="h-11 w-full rounded-xl border border-tradex-border bg-tradex-elevated pl-9 pr-3 text-sm text-white outline-none placeholder:text-tradex-muted focus:border-tradex-electric focus:ring-2 focus:ring-tradex-electric/15"
                />
              </div>
            </div>

            {filteredHoldings.length === 0 && (
              <div className="mt-5 rounded-2xl border border-dashed border-tradex-border bg-tradex-elevated/40 px-5 py-12 text-center">
                <Layers3
                  size={30}
                  className="mx-auto text-tradex-muted"
                />

                <h3 className="mt-3 font-bold text-white">
                  No verified holdings yet
                </h3>

                <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-tradex-secondary">
                  Holdings will be listed after secure broker
                  integration and verified trade execution.
                </p>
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
            className="mt-5 rounded-2xl border border-dashed border-tradex-border bg-tradex-elevated/40 px-5 py-12 text-center"
          >
            <History
              size={30}
              className="mx-auto text-tradex-muted"
            />

            <h3 className="mt-3 font-bold text-white">
              No portfolio activity
            </h3>

            <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-tradex-secondary">
              Verified deposits, withdrawals, executed trades
              and portfolio changes will appear here.
            </p>
          </motion.div>
        )}
      </section>

      {/* Quick Actions */}
      <section className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
        <Link
          to="/markets"
          className={`${actionClass} border-tradex-green/30 bg-tradex-green text-[#03110A] shadow-green-glow hover:bg-[#55FF35]`}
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

      {/* Security Information */}
      <section className="rounded-2xl border border-tradex-success/20 bg-tradex-success/5 p-4 sm:rounded-3xl sm:p-5">
        <div className="flex min-w-0 items-center gap-3">
          <ShieldCheck
            size={22}
            className="shrink-0 text-tradex-success"
          />

          <h3 className="font-extrabold text-white">
            Portfolio data protection
          </h3>
        </div>

        <p className="mt-3 text-xs leading-6 text-tradex-secondary sm:text-sm">
          Portfolio balances, holdings and profit/loss figures
          must come from verified transaction records and
          authorized broker data. SPL TradeX Pro will not
          display invented balances or returns.
        </p>
      </section>

      <p className="text-center text-[10px] leading-5 text-tradex-muted sm:text-xs">
        SPL TradeX Pro · Secure portfolio integration pending.
      </p>
    </div>
  );
}
