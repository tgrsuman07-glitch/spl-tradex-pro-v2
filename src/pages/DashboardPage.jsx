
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
  Eye,
  Globe2,
  ShieldCheck,
  Wallet,
  TrendingUp,
  Bell,
} from "lucide-react";

import StatCard from "../components/StatCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

const marketCategories = [
  {
    name: "Stocks",
    description: "Explore global stock markets",
    icon: CandlestickChart,
    path: "/markets",
  },
  {
    name: "Forex",
    description: "Explore currency pairs",
    icon: Globe2,
    path: "/markets",
  },
  {
    name: "Crypto",
    description: "Explore digital assets",
    icon: Bitcoin,
    path: "/markets",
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

const cardClass =
  "min-w-0 rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

const linkClass =
  "inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition active:scale-[0.98]";

export default function DashboardPage() {
  return (
    <div className="min-w-0 space-y-7 pb-6 sm:space-y-9">

      {/* Welcome Header */}
      <section className="flex min-w-0 flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-tradex-electric sm:text-xs">
            Your trading workspace
          </p>

          <h1 className="mt-2 break-words text-2xl font-black tracking-tight text-tradex-text sm:text-3xl lg:text-4xl">
            Welcome to{" "}
            <span className="text-tradex-electric">
              TradeX Pro
            </span>
          </h1>

          <p className="mt-2 text-xs leading-6 text-tradex-secondary sm:text-sm">
            Your markets, portfolio and trading tools in one place.
          </p>
        </div>

        <Link
          to="/notifications"
          className={`${linkClass} w-fit shrink-0 border-tradex-border bg-tradex-elevated text-tradex-electric hover:border-tradex-electric/50`}
        >
          <Bell size={17} />
          Notifications
        </Link>
      </section>

      {/* Premium Hero */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative isolate min-w-0 overflow-hidden rounded-3xl border border-sky-400/40 p-5 shadow-[0_0_34px_rgba(36,123,255,.20),0_18px_48px_rgba(0,0,0,.38)] sm:rounded-[30px] sm:p-7 lg:p-9"
        style={{
          background:
            "radial-gradient(ellipse at 82% 50%, rgba(0,240,160,.18), transparent 38%), linear-gradient(115deg, #071B3D 0%, #0B2E69 52%, #061B2B 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-tradex-blue/20 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 -z-10 h-52 w-52 rounded-full bg-tradex-green/10 blur-3xl"
        />

        <div className="relative z-10 flex min-w-0 flex-col justify-between gap-7 md:flex-row md:items-center">
          <div className="min-w-0 max-w-2xl">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-tradex-electric/25 bg-tradex-blue/10 px-3 py-2 text-[10px] font-bold text-tradex-electric sm:text-xs">
              <Activity size={15} />
              Professional trading workspace
            </span>

            <h2 className="mt-5 break-words text-2xl font-black tracking-tight text-tradex-text sm:text-3xl lg:text-4xl">
              Explore global markets.
              <span className="mt-1 block text-tradex-electric">
                Stay in control.
              </span>
            </h2>

            <p className="mt-3 max-w-xl text-xs leading-6 text-tradex-secondary sm:text-sm">
              Access market categories, manage your watchlist and
              monitor your portfolio from one professional workspace.
            </p>

            <div className="mt-6 flex min-w-0 flex-wrap gap-3">
              <Link
                to="/markets"
                className={`${linkClass} border-tradex-green/30 bg-tradex-green text-[#03110A] shadow-green-glow hover:brightness-110`}
              >
                <CandlestickChart size={18} />
                Explore Markets
              </Link>

              <Link
                to="/portfolio"
                className={`${linkClass} border-tradex-electric/30 bg-tradex-blue/10 text-tradex-electric hover:bg-tradex-blue/20`}
              >
                View Portfolio
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          <div className="mx-auto flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border border-tradex-electric/30 bg-tradex-blue/10 text-tradex-electric shadow-blue-glow sm:h-32 sm:w-32 md:mx-0 lg:h-36 lg:w-36">
            <BarChart3 size={52} strokeWidth={1.5} />
          </div>
        </div>
      </motion.section>

      {/* Account Overview */}
      <section className="min-w-0">
        <SectionHeading
          eyebrow="Account overview"
          title="Your account"
          description="Verified account figures will appear after secure integrations."
        />

        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          <StatCard
            title="Account Balance"
            value="Not connected"
            description="Wallet integration pending"
            icon={Wallet}
            tone="blue"
          />

          <StatCard
            title="Portfolio Value"
            value="Not connected"
            description="Holdings integration pending"
            icon={BriefcaseBusiness}
            tone="green"
          />

          <StatCard
            title="Total Profit / Loss"
            value="Not available"
            description="Verified trade history required"
            icon={TrendingUp}
            tone="violet"
          />

          <StatCard
            title="Open Positions"
            value="Not connected"
            description="Broker integration pending"
            icon={Activity}
            tone="gold"
          />
        </div>
      </section>

      {/* Markets */}
      <section className="min-w-0">
        <SectionHeading
          eyebrow="Global opportunities"
          title="Explore Markets"
          description="Choose a market category to explore."
          action={
            <Link
              to="/markets"
              className="inline-flex min-h-10 items-center text-xs font-bold text-tradex-electric hover:underline sm:text-sm"
            >
              View all markets
              <ArrowUpRight size={16} className="ml-1" />
            </Link>
          }
        />

        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {marketCategories.map((market, index) => {
            const Icon = market.icon;

            return (
              <motion.div
                key={market.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                whileHover={{ y: -3 }}
                className={`${cardClass} group p-4 transition-colors hover:border-tradex-electric/40 sm:p-5`}
              >
                <div className="flex min-w-0 items-center justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric sm:h-12 sm:w-12">
                    <Icon size={23} />
                  </div>

                  <span className="rounded-full border border-tradex-warning/20 bg-tradex-warning/10 px-2.5 py-1.5 text-[9px] font-bold text-tradex-warning sm:text-[10px]">
                    Data pending
                  </span>
                </div>

                <h3 className="mt-5 text-base font-extrabold text-tradex-text sm:text-lg">
                  {market.name}
                </h3>

                <p className="mt-1 text-xs leading-5 text-tradex-secondary sm:text-sm">
                  {market.description}
                </p>

                <div className="mt-5 border-t border-tradex-border/70 pt-4">
                  <Link
                    to={market.path}
                    className={`${linkClass} w-full border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric hover:bg-tradex-blue/20`}
                  >
                    Explore {market.name}
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Chart Preview */}
      <section className={`${cardClass} min-w-0 overflow-hidden p-4 sm:p-6`}>
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-electric sm:text-xs">
              Market intelligence
            </p>

            <h2 className="mt-1 break-words text-lg font-extrabold text-tradex-text sm:text-xl">
              Advanced Market Chart
            </h2>
          </div>

          <span className="rounded-full border border-tradex-warning/20 bg-tradex-warning/10 px-3 py-2 text-[10px] font-bold text-tradex-warning">
            Provider pending
          </span>
        </div>

        <div className="mt-5 flex min-h-52 min-w-0 flex-col items-center justify-center rounded-2xl border border-dashed border-tradex-border bg-tradex-background/70 p-5 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
            <CandlestickChart size={30} />
          </div>

          <h3 className="mt-4 text-sm font-bold text-tradex-text sm:text-base">
            Professional charts coming online
          </h3>

          <p className="mt-2 max-w-md text-xs leading-5 text-tradex-secondary">
            Live candles, indicators, timeframes and technical analysis
            will be enabled after a verified market-data provider is connected.
          </p>

          <Link
            to="/markets"
            className={`${linkClass} mt-4 border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric hover:bg-tradex-blue/20`}
          >
            Open Markets
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* Quick Actions and Platform Status */}
      <section className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-[1.2fr_0.8fr] lg:gap-5">
        <div className={`${cardClass} min-w-0 p-4 sm:p-6`}>
          <SectionHeading
            eyebrow="Quick access"
            title="Your tools"
            description="Open your main platform sections."
          />

          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.label}
                  to={action.path}
                  className="group flex min-w-0 items-center gap-3 rounded-2xl border border-tradex-border/70 bg-tradex-elevated/70 p-3 transition hover:border-tradex-electric/40 hover:bg-tradex-blue/10 sm:p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric transition group-hover:scale-105 sm:h-11 sm:w-11">
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="break-words text-xs font-bold text-tradex-text sm:text-sm">
                      {action.label}
                    </h3>

                    <p className="mt-1 break-words text-[10px] leading-5 text-tradex-muted sm:text-xs">
                      {action.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-tradex-muted transition group-hover:text-tradex-electric"
                  />
                </Link>
              );
            })}
          </div>
        </div>

        <div className={`${cardClass} min-w-0 p-4 sm:p-6`}>
          <SectionHeading
            eyebrow="Platform status"
            title="Security & services"
          />

          <div className="flex min-w-0 items-start gap-3 rounded-2xl border border-tradex-success/20 bg-tradex-success/5 p-3 sm:p-4">
            <ShieldCheck
              size={22}
              className="shrink-0 text-tradex-success"
            />

            <div className="min-w-0">
              <h3 className="text-sm font-bold text-tradex-text">
                Security first
              </h3>

              <p className="mt-1 text-xs leading-5 text-tradex-secondary">
                Real-money transactions require verified, authorized
                financial and broker integrations.
              </p>
            </div>
          </div>

          <div className="mt-3 flex min-w-0 items-center gap-3 rounded-2xl border border-tradex-border/70 bg-tradex-elevated/60 p-3 sm:p-4">
            <Clock3 size={20} className="shrink-0 text-tradex-warning" />

            <div className="min-w-0">
              <p className="text-sm font-bold text-tradex-text">
                Market data
              </p>

              <p className="mt-1 text-xs text-tradex-muted">
                Waiting for provider connection
              </p>
            </div>
          </div>

          <div className="mt-3 flex min-w-0 items-center gap-3 rounded-2xl border border-tradex-border/70 bg-tradex-elevated/60 p-3 sm:p-4">
            <Wallet size={20} className="shrink-0 text-tradex-electric" />

            <div className="min-w-0">
              <p className="text-sm font-bold text-tradex-text">
                Trading services
              </p>

              <p className="mt-1 text-xs text-tradex-muted">
                Secure integration pending
              </p>
            </div>
          </div>
        </div>
      </section>

      <p className="px-2 text-center text-[10px] leading-5 text-tradex-muted sm:text-xs">
        SPL TradeX Pro · Live market data and real-money trading are not yet connected.
      </p>
    </div>
  );
}
