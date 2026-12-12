
import React from "react";
import {
  BriefcaseBusiness,
  TrendingUp,
  Wallet,
  PieChart,
  Clock3,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";
import StatCard from "../components/StatCard.jsx";

export default function PortfolioPage() {
  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Investment overview"
        title="My Portfolio"
        description="Manage and monitor your investment holdings in one place."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Portfolio"
          value="Not connected"
          description="Portfolio service pending"
          icon={BriefcaseBusiness}
        />
        <StatCard
          title="Invested Amount"
          value="Not available"
          description="Verified holdings required"
          icon={Wallet}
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
      </div>

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-50 text-blue-600">
            <BriefcaseBusiness size={30} />
          </div>

          <h2 className="mt-5 text-xl font-extrabold text-slate-900">
            Your portfolio will appear here
          </h2>

          <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500">
            Your verified investments, holdings, asset quantities and
            portfolio performance will be displayed after secure account
            and broker integration.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-xs font-bold text-amber-700">
            <Clock3 size={15} />
            Portfolio integration pending
          </div>
        </div>
      </motion.section>

      <section className="rounded-3xl border border-emerald-100 bg-emerald-50/70 p-5">
        <div className="flex items-center gap-3">
          <ShieldCheck size={21} className="text-emerald-700" />
          <h3 className="font-bold text-emerald-900">
            Portfolio security
          </h3>
        </div>

        <p className="mt-2 text-sm leading-6 text-emerald-800/80">
          Portfolio balances and holdings must come from verified
          transaction records. No invented balances or returns will
          be displayed.
        </p>
      </section>
    </div>
  );
}
