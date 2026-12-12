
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
import GlassButton from "../components/GlassButton.jsx";

const tabs = [
  { id: "overview", label: "Overview", icon: PieChart },
  { id: "holdings", label: "Holdings", icon: Layers3 },
  { id: "activity", label: "Activity", icon: History },
];

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [search, setSearch] = useState("");

  const holdings = useMemo(() => [], []);

  const filteredHoldings = holdings.filter((item) =>
    `${item.name} ${item.symbol}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
  );

  return (
    <div className="space-y-7 pb-5">
      <SectionHeading
        eyebrow="Investment command center"
        title="My Portfolio"
        description="Track your holdings, investment performance and portfolio activity."
        action={
          <Link to="/markets">
            <GlassButton variant="secondary">
              <CandlestickChart size={16} />
              Explore Markets
            </GlassButton>
          </Link>
        }
      />

      {/* Portfolio summary */}
      <section className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50/70 to-emerald-50/60 p-5 shadow-sm sm:p-7">
        <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-blue-200/20 blur-3xl" />
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
              <BriefcaseBusiness size={18} className="text-blue-600" />
              Total Portfolio Value
            </div>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-[10px] font-bold text-amber-700">
              Account not connected
            </span>
          </div>

          <div className="mt-5">
            <p className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
              Not available
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Your verified portfolio balance will appear here.
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              { label: "Invested Capital", icon: Wallet },
              { label: "Unrealized P&L", icon: TrendingUp },
              { label: "Available Assets", icon: Layers3 },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/80 bg-white/75 p-4 shadow-sm backdrop-blur"
                >
                  <div className="flex items-center gap-2 text-slate-500">
                    <Icon size={16} className="text-blue-600" />
                    <span className="text-xs font-semibold">
                      {item.label}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-extrabold text-slate-800">
                    Not available
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
      </section>

      {/* Portfolio navigation */}
      <section className="rounded-3xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
        <div className="flex gap-2 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold transition ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20"
                    : "bg-slate-50 text-slate-600 hover:bg-blue-50"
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
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-5 py-12 text-center"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-50 text-blue-600">
              <PieChart size={30} />
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-slate-900">
              Portfolio overview
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Your verified portfolio value, asset allocation,
              performance chart and investment distribution
              will appear here after account integration.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-xs font-bold text-amber-700">
              <Clock3 size={15} />
              Data connection pending
            </span>
          </motion.div>
        )}

        {/* Holdings */}
        {activeTab === "holdings" && (
          <motion.div
            key="holdings"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-extrabold text-slate-900">
                  Your Holdings
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Your verified investment assets.
                </p>
              </div>

              <div className="relative sm:w-64">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search holdings..."
                  aria-label="Search holdings"
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
                />
              </div>
            </div>

            {filteredHoldings.length === 0 && (
              <div className="mt-5 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-5 py-12 text-center">
                <Layers3
                  size={30}
                  className="mx-auto text-slate-300"
                />
                <h3 className="mt-3 font-bold text-slate-800">
                  No verified holdings yet
                </h3>
                <p className="mt-2 text-xs leading-5 text-slate-500">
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
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-5 py-12 text-center"
          >
            <History
              size={30}
              className="mx-auto text-slate-300"
            />
            <h3 className="mt-3 font-bold text-slate-800">
              No portfolio activity
            </h3>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Verified deposits, withdrawals, executed trades
              and portfolio changes will appear here.
            </p>
          </motion.div>
        )}
      </section>

      {/* Quick actions */}
      <section className="grid gap-3 sm:grid-cols-2">
        <Link to="/markets">
          <GlassButton variant="primary" fullWidth>
            <CandlestickChart size={17} />
            Explore Markets
            <ArrowUpRight size={16} />
          </GlassButton>
        </Link>

        <Link to="/orders">
          <GlassButton variant="secondary" fullWidth>
            <History size={17} />
            View Order History
            <ArrowUpRight size={16} />
          </GlassButton>
        </Link>
      </section>

      {/* Security information */}
      <section className="rounded-3xl border border-emerald-100 bg-emerald-50/60 p-5">
        <div className="flex items-center gap-3">
          <ShieldCheck size={22} className="text-emerald-700" />
          <h3 className="font-extrabold text-emerald-900">
            Portfolio data protection
          </h3>
        </div>

        <p className="mt-2 text-sm leading-6 text-emerald-800/80">
          Portfolio balances, holdings and profit/loss figures
          must come from verified transaction records and
          authorized broker data. SPL TradeX Pro will not
          display invented balances or returns.
        </p>
      </section>

      <p className="text-center text-xs text-slate-400">
        SPL TradeX Pro · Secure portfolio integration pending.
      </p>
    </div>
  );
}
