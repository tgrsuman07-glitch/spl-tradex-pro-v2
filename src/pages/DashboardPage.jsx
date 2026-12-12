
import React from "react";
import {
  Activity,
  ArrowDownToLine,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Clock3,
  Globe2,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { motion } from "framer-motion";
import StatCard from "../components/StatCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import GlassButton from "../components/GlassButton.jsx";

const marketCategories = [
  { name: "Stocks", description: "Stock market instruments", icon: BarChart3 },
  { name: "Forex", description: "Currency market instruments", icon: Globe2 },
  { name: "Crypto", description: "Digital asset markets", icon: Activity },
];

const quickActions = [
  { label: "Deposit", icon: ArrowDownToLine },
  { label: "Withdraw", icon: ArrowUpRight },
  { label: "View Portfolio", icon: BriefcaseBusiness },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
            Trading workspace
          </p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
            Welcome to <span className="text-blue-600">TradeX Pro</span>
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Your professional trading dashboard.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 shadow-sm sm:self-auto">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          Development environment
        </div>
      </section>

      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-6 text-white shadow-xl sm:p-9"
      >
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-7 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100 backdrop-blur-xl">
              <Activity size={14} />
              Platform foundation
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Your financial workspace starts here.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
              SPL TradeX Pro is being developed with a focus on secure
              accounts, market information and professional trading tools.
              Verified market and broker services will be connected separately.
            </p>
          </div>

          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[26px] border border-white/15 bg-white/10 shadow-2xl backdrop-blur-xl">
            <BarChart3 size={36} className="text-emerald-300" />
          </div>
        </div>
      </motion.section>

      <section>
        <SectionHeading
          eyebrow="Account overview"
          title="Your account"
          description="Account figures will appear after secure account and wallet integration."
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Account Balance"
            value="Not connected"
            description="Secure wallet integration pending"
            icon={Wallet}
          />
          <StatCard
            title="Portfolio Value"
            value="Not connected"
            description="Portfolio integration pending"
            icon={BriefcaseBusiness}
          />
          <StatCard
            title="Total Profit / Loss"
            value="Not available"
            description="Verified trade history required"
            icon={TrendingIcon}
          />
          <StatCard
            title="Open Positions"
            value="Not connected"
            description="Broker integration pending"
            icon={Activity}
          />
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Explore markets"
          title="Market categories"
          description="Choose a market category to explore when verified market data is connected."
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
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Icon size={23} />
                </div>

                <h3 className="mt-5 font-extrabold text-slate-900">
                  {market.name}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {market.description}
                </p>

                <div className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-amber-600">
                  <Clock3 size={14} />
                  Integration pending
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <SectionHeading
            eyebrow="Trading activity"
            title="Recent activity"
            description="Your verified orders and transactions will appear here."
          />

          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-5 py-10 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-400 shadow-sm">
              <Clock3 size={23} />
            </div>
            <h3 className="mt-4 text-sm font-bold text-slate-800">
              No activity available
            </h3>
            <p className="mt-2 max-w-sm text-xs leading-5 text-slate-500">
              Orders and transactions will be displayed after secure trading
              services are connected.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <SectionHeading
            eyebrow="Account tools"
            title="Quick actions"
          />

          <div className="space-y-3">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <div
                  key={action.label}
                  className="flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 p-4"
                >
                  <div className="flex items-center gap-3">
                    <Icon size={19} className="text-blue-600" />
                    <span className="text-sm font-semibold text-slate-700">
                      {action.label}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Coming later
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-5 rounded-2xl bg-emerald-50 p-4">
            <div className="flex items-center gap-2 text-emerald-700">
              <ShieldCheck size={18} />
              <span className="text-xs font-bold">Security first</span>
            </div>
            <p className="mt-2 text-xs leading-5 text-emerald-800/80">
              Real-money transactions will require verified and authorized
              financial integrations.
            </p>
          </div>

          <GlassButton
            variant="secondary"
            className="mt-5 w-full"
            disabled
          >
            Trading services not connected
          </GlassButton>
        </div>
      </section>

      <p className="text-center text-xs text-slate-400">
        SPL TradeX Pro · Market data and trading services are not yet connected.
      </p>
    </div>
  );
}

function TrendingIcon(props) {
  return <Activity {...props} />;
}
