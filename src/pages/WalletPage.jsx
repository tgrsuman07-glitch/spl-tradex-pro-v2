
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Wallet,
  ArrowDownToLine,
  ArrowUpFromLine,
  ShieldCheck,
  Clock3,
  CircleDollarSign,
  History,
  ReceiptText,
  CircleHelp,
  Activity,
  TrendingUp,
  ChevronRight,
  LockKeyhole,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";

const panel =
  "min-w-0 overflow-hidden rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

function StatCard({ icon: Icon, title, value, subtitle, color }) {
  return (
    <div className={`${panel} p-4 sm:p-5`}>
      <div className="flex items-center justify-between">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${color}`}>
          <Icon size={21} />
        </div>
        <Activity size={17} className="text-tradex-muted" />
      </div>
      <p className="mt-4 text-xs text-tradex-secondary">{title}</p>
      <p className="mt-1 text-lg font-extrabold text-white">{value}</p>
      <p className="mt-1 text-[10px] text-tradex-muted">{subtitle}</p>
    </div>
  );
}

export default function WalletPage() {
  return (
    <div className="min-w-0 space-y-6 pb-8 sm:space-y-8">
      <SectionHeading
        eyebrow="Multi-Currency Funds Center"
        title="My Wallet"
        description="Manage your funds, deposits, withdrawals and wallet activity."
      />

      {/* Premium Wallet Card */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative isolate min-w-0 overflow-hidden rounded-3xl border border-blue-400/25 bg-gradient-to-br from-[#123A70] via-[#0A2143] to-[#061226] p-5 shadow-[0_15px_55px_rgba(0,90,200,0.18)] sm:rounded-[32px] sm:p-7"
      >
        <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/4 -z-10 h-52 w-52 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-300/20 bg-blue-400/10 text-blue-200">
                <Wallet size={23} />
              </div>
              <div>
                <p className="text-sm font-extrabold text-white">Main USD Wallet</p>
                <p className="mt-0.5 text-[10px] text-blue-200/70">SPL TradeX Pro</p>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1.5 text-[10px] font-bold text-amber-300">
              <Clock3 size={13} />
              Backend Pending
            </span>
          </div>

          <div className="mt-8">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-100/70">
              <CircleDollarSign size={15} />
              Available Balance
            </div>
            <h2 className="mt-3 break-words text-4xl font-black tracking-tight text-white sm:text-5xl">
              USD — Not Connected
            </h2>
            <p className="mt-3 max-w-lg text-xs leading-6 text-blue-100/65 sm:text-sm">
              Your verified wallet balance will appear after secure wallet integration.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-xl">
              <div className="flex items-center gap-2 text-blue-100/65">
                <ArrowDownToLine size={15} />
                <span className="text-xs">Total Deposits</span>
              </div>
              <p className="mt-3 text-base font-extrabold text-white">Not Available</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-xl">
              <div className="flex items-center gap-2 text-blue-100/65">
                <ArrowUpFromLine size={15} />
                <span className="text-xs">Total Withdrawals</span>
              </div>
              <p className="mt-3 text-base font-extrabold text-white">Not Available</p>
            </div>
          </div>

          {/* Dedicated Page Actions */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Link
              to="/wallet/add-money"
              className="flex min-h-[56px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 to-green-500 px-3 text-sm font-extrabold text-[#052316] shadow-[0_5px_25px_rgba(16,185,129,0.2)] transition hover:brightness-110"
            >
              <ArrowDownToLine size={19} />
              Add Money
            </Link>
            <Link
              to="/wallet/withdraw"
              className="flex min-h-[56px] items-center justify-center gap-2 rounded-2xl border border-blue-300/30 bg-blue-400/10 px-3 text-sm font-extrabold text-white transition hover:bg-blue-400/20"
            >
              <ArrowUpFromLine size={19} />
              Withdraw
            </Link>
          </div>

          <div className="mt-5 flex items-center gap-2 text-[10px] text-blue-100/50">
            <ShieldCheck size={14} />
            Secure wallet interface · Verified balance pending
          </div>
        </div>
      </motion.section>

      {/* Wallet Statistics */}
      <section className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <StatCard
          icon={CircleDollarSign}
          title="Available USD"
          value="Not Connected"
          subtitle="Verified wallet balance"
          color="bg-blue-500/10 text-blue-300"
        />
        <StatCard
          icon={ArrowDownToLine}
          title="Deposit History"
          value="Not Available"
          subtitle="Payment records pending"
          color="bg-emerald-500/10 text-emerald-300"
        />
        <StatCard
          icon={ArrowUpFromLine}
          title="Withdrawal History"
          value="Not Available"
          subtitle="Payout records pending"
          color="bg-violet-500/10 text-violet-300"
        />
      </section>

      {/* Transaction History */}
      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-lg font-extrabold text-white">Transaction History</h2>
            <p className="mt-1 text-xs text-tradex-secondary">
              Your verified wallet activity will appear here.
            </p>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
            <ReceiptText size={21} />
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-dashed border-tradex-border bg-tradex-elevated/60 px-4 py-10 text-center">
          <History size={30} className="mx-auto text-tradex-muted" />
          <h3 className="mt-3 font-bold text-white">No Transaction Records</h3>
          <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-tradex-secondary">
            Deposit and withdrawal records will appear here after secure backend integration.
          </p>
        </div>
      </section>

      {/* Wallet Security */}
      <section className="rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.04] p-4 sm:rounded-3xl sm:p-5">
        <div className="flex items-center gap-3">
          <ShieldCheck size={22} className="shrink-0 text-emerald-300" />
          <h3 className="font-extrabold text-white">Multi-Currency Wallet Security</h3>
        </div>
        <div className="mt-4 space-y-3 text-xs leading-6 text-tradex-secondary sm:text-sm">
          {[
            "All wallet credits must be verified on the secure backend.",
            "INR-to-USD rates and conversion records must be stored for every deposit.",
            "Payment verification and duplicate transaction protection are required.",
            "Payment secrets must never be exposed in frontend code.",
          ].map((item) => (
            <div key={item} className="flex items-start gap-2">
              <ShieldCheck size={16} className="mt-1 shrink-0 text-emerald-300" />
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Support */}
      <Link
        to="/profile"
        className="flex min-w-0 items-center gap-3 rounded-2xl border border-tradex-border bg-tradex-card p-4 transition hover:border-tradex-electric/40"
      >
        <CircleHelp size={21} className="shrink-0 text-tradex-electric" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-white">Need Wallet Assistance?</p>
          <p className="mt-1 text-xs text-tradex-secondary">
            Visit your profile for support information.
          </p>
        </div>
        <ChevronRight size={18} className="shrink-0 text-tradex-muted" />
      </Link>

      <p className="text-center text-[10px] leading-5 text-tradex-muted">
        SPL TradeX Pro · USD Base Wallet · INR/USD Deposit Architecture
      </p>
    </div>
  );
}
