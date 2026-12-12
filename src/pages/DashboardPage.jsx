
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowDownToLine,
  ArrowUpRight,
  BarChart3,
  Bitcoin,
  BriefcaseBusiness,
  CandlestickChart,
  Clock3,
  Globe2,
  ShieldCheck,
  Wallet,
  TrendingUp,
  Bell,
  Eye,
} from "lucide-react";
import StatCard from "../components/StatCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import GlassButton from "../components/GlassButton.jsx";

const marketCategories = [
  {
    name: "Stocks",
    description: "Explore global stock markets",
    icon: CandlestickChart,
    path: "/markets",
    color: "blue",
  },
  {
    name: "Forex",
    description: "Explore currency pairs",
    icon: Globe2,
    path: "/markets",
    color: "emerald",
  },
  {
    name: "Crypto",
    description: "Explore digital assets",
    icon: Bitcoin,
    path: "/markets",
    color: "violet",
  },
];

const quickActions = [
  {
    label: "Add Funds",
    description: "Open wallet services",
    icon: ArrowDownToLine,
    path: "/wallet",
  },
  {
    label: "My Portfolio",
    description: "View your holdings",
    icon: BriefcaseBusiness,
    path: "/portfolio",
  },
  {
    label: "Order History",
    description: "Review your orders",
    icon: Activity,
    path: "/orders",
  },
  {
    label: "Watchlist",
    description: "Track selected assets",
    icon: Eye,
    path: "/watchlist",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8 pb-4">

      {/* Welcome Header */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-600">
            Your trading workspace
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Welcome to <span className="text-blue-600">TradeX Pro</span>
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Your markets, portfolio and trading tools in one place.
          </p>
        </div>

        <Link to="/notifications">
          <GlassButton variant="secondary">
            <Bell size={17} />
            Notifications
          </GlassButton>
        </Link>
      </section>

      {/* Premium Hero */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-[30px] border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-indigo-50 p-6 shadow-[0_15px_45px_rgba(37,99,235,0.08)] sm:p-9"
      >
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-52 w-52 rounded-full bg-emerald-300/20 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-7 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3 py-2 text-xs font-bold text-blue-700 shadow-sm backdrop-blur-xl">
              <Activity size={15} />
              Professional trading workspace
            </span>

            <h2 className="mt-5 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
              Explore global markets.
              <span className="block text-blue-600">
                Stay in control.
              </span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
              Access market categories, manage your watchlist and
              monitor your portfolio from one professional workspace.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/markets">
                <GlassButton>
                  <CandlestickChart size={18} />
                  Explore Markets
                </GlassButton>
              </Link>

              <Link to="/portfolio">
                <GlassButton variant="secondary">
                  View Portfolio
                  <ArrowUpRight size={17} />
                </GlassButton>
              </Link>
            </div>
          </div>

          <div className="mx-auto flex h-28 w-28 shrink-0 items-center justify-center rounded-[32px] border border-white bg-white/75 text-blue-600 shadow-[inset_0_3px_10px_rgba(255,255,255,0.95),0_15px_35px_rgba(37,99,235,0.12)] backdrop-blur-2xl md:mx-0 md:h-36 md:w-36">
            <BarChart3 size={58} strokeWidth={1.5} />
          </div>
        </div>
      </motion.section>

      {/* Account Overview */}
      <section>
        <SectionHeading
          eyebrow="Account overview"
          title="Your account"
          description="Your verified account figures will appear after secure integrations."
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Account Balance"
            value="Not connected"
            description="Wallet integration pending"
            icon={Wallet}
          />

          <StatCard
            title="Portfolio Value"
            value="Not connected"
            description="Holdings integration pending"
            icon={BriefcaseBusiness}
          />

          <StatCard
            title="Total Profit / Loss"
            value="Not available"
            description="Verified trade history required"
            icon={TrendingUp}
          />

          <StatCard
            title="Open Positions"
            value="Not connected"
            description="Broker integration pending"
            icon={Activity}
          />
        </div>
      </section>

      {/* Markets */}
      <section>
        <SectionHeading
          eyebrow="Global opportunities"
          title="Explore Markets"
          description="Choose a market category to explore."
          action={
            <Link
              to="/markets"
              className="text-sm font-bold text-blue-600 hover:text-blue-800"
            >
              View all markets →
            </Link>
          }
        />

        <div className="grid gap-4 md:grid-cols-3">
          {marketCategories.map((market, index) => {
            const Icon = market.icon;

            return (
              <motion.div
                key={market.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_8px_28px_rgba(15,23,42,0.04)] transition-shadow hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon size={24} />
                  </div>

                  <span className="rounded-full bg-amber-50 px-3 py-1.5 text-[10px] font-bold text-amber-700">
                    Data pending
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-extrabold text-slate-900">
                  {market.name}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {market.description}
                </p>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <Link to={market.path}>
                    <GlassButton
                      variant="secondary"
                      fullWidth
                    >
                      Explore {market.name}
                      <ArrowUpRight size={16} />
                    </GlassButton>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Chart Preview */}
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Market intelligence
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-slate-900">
              Advanced Market Chart
            </h2>
          </div>

          <span className="rounded-full bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700">
            Provider pending
          </span>
        </div>

        <div className="mt-5 flex min-h-52 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-5 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
            <CandlestickChart size={30} />
          </div>

          <h3 className="mt-4 font-bold text-slate-800">
            Professional charts coming online
          </h3>

          <p className="mt-2 max-w-md text-xs leading-5 text-slate-500">
            Live candles, indicators, timeframes and technical analysis
            will be enabled after a verified market-data provider is connected.
          </p>

          <Link to="/markets" className="mt-4">
            <GlassButton variant="secondary">
              Open Markets
              <ArrowUpRight size={16} />
            </GlassButton>
          </Link>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeading
            eyebrow="Quick access"
            title="Your tools"
            description="Open your main platform sections."
          />

          <div className="grid gap-3 sm:grid-cols-2">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.label}
                  to={action.path}
                  className="group flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-4 transition hover:border-blue-200 hover:bg-blue-50/60"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white bg-white text-blue-600 shadow-sm transition group-hover:scale-105">
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-bold text-slate-800">
                      {action.label}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {action.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="text-slate-400 transition group-hover:text-blue-600"
                  />
                </Link>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <SectionHeading
            eyebrow="Platform status"
            title="Security & services"
          />

          <div className="flex items-start gap-3 rounded-2xl bg-emerald-50 p-4">
            <ShieldCheck size={22} className="shrink-0 text-emerald-700" />

            <div>
              <h3 className="text-sm font-bold text-emerald-900">
                Security first
              </h3>
              <p className="mt-1 text-xs leading-5 text-emerald-800/80">
                Real-money transactions require verified, authorized
                financial and broker integrations.
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-3 rounded-2xl border border-slate-100 p-4">
            <Clock3 size={20} className="text-amber-600" />
            <div>
              <p className="text-sm font-bold text-slate-800">
                Market data
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Waiting for provider connection
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-3 rounded-2xl border border-slate-100 p-4">
            <Wallet size={20} className="text-blue-600" />
            <div>
              <p className="text-sm font-bold text-slate-800">
                Trading services
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Secure integration pending
              </p>
            </div>
          </div>
        </div>
      </section>

      <p className="text-center text-xs text-slate-400">
        SPL TradeX Pro · Live market data and real-money trading are not yet connected.
      </p>
    </div>
  );
}
