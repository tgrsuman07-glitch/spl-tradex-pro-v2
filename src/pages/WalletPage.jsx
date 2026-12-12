
import React from "react";
import {
  Wallet,
  ArrowDownToLine,
  ArrowUpFromLine,
  ShieldCheck,
  Clock3,
  CreditCard,
  CircleDollarSign,
} from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";
import StatCard from "../components/StatCard.jsx";
import GlassButton from "../components/GlassButton.jsx";

export default function WalletPage() {
  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Funds and transactions"
        title="My Wallet"
        description="Manage your wallet, deposits and withdrawal requests."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Available Balance"
          value="Not connected"
          description="Secure wallet connection pending"
          icon={Wallet}
        />
        <StatCard
          title="Total Deposits"
          value="Not available"
          description="Verified transaction records required"
          icon={ArrowDownToLine}
        />
        <StatCard
          title="Total Withdrawals"
          value="Not available"
          description="Withdrawal records pending"
          icon={ArrowUpFromLine}
        />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <CircleDollarSign size={25} />
            </div>

            <p className="mt-5 text-sm font-semibold text-slate-500">
              Main wallet balance
            </p>

            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900">
              USD — Not connected
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Your verified wallet balance will appear here.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:min-w-44">
            <GlassButton
              disabled
              className="w-full"
            >
              <ArrowDownToLine size={17} className="mr-2" />
              Deposit
            </GlassButton>

            <GlassButton
              disabled
              variant="secondary"
              className="w-full"
            >
              <ArrowUpFromLine size={17} className="mr-2" />
              Withdraw
            </GlassButton>
          </div>
        </div>
      </motion.section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <CreditCard size={22} />
          </div>

          <h3 className="mt-4 text-lg font-extrabold text-slate-900">
            Deposit Funds
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Deposit methods and supported currencies will be enabled
            after a secure payment provider is integrated.
          </p>

          <p className="mt-5 text-xs font-bold text-amber-600">
            Payment integration pending
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <ArrowUpFromLine size={22} />
          </div>

          <h3 className="mt-4 text-lg font-extrabold text-slate-900">
            Withdraw Funds
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Withdrawal requests will be processed only through
            verified payment and account procedures.
          </p>

          <p className="mt-5 text-xs font-bold text-amber-600">
            Withdrawal service pending
          </p>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Recent Transactions
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Your wallet activity will appear here.
            </p>
          </div>

          <Clock3 size={21} className="text-slate-400" />
        </div>

        <div className="mt-6 rounded-2xl border border-dashed border-slate-200 px-4 py-10 text-center">
          <Wallet size={30} className="mx-auto text-slate-300" />

          <h4 className="mt-3 font-bold text-slate-800">
            No transaction data available
          </h4>

          <p className="mt-2 text-sm text-slate-500">
            Transactions will be displayed after secure wallet
            integration.
          </p>
        </div>
      </section>

      <section className="rounded-3xl border border-emerald-100 bg-emerald-50/70 p-5">
        <div className="flex items-center gap-3">
          <ShieldCheck size={21} className="text-emerald-700" />
          <h3 className="font-bold text-emerald-900">
            Wallet Security
          </h3>
        </div>

        <p className="mt-2 text-sm leading-6 text-emerald-800/80">
          Wallet balances and transactions must be verified on the
          secure backend. Payment credentials and secret keys must
          never be exposed in frontend code.
        </p>
      </section>
    </div>
  );
}
