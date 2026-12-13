
import React, { useState, useCallback } from "react";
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
  ChevronRight,
  Eye,
  EyeOff,
  Volume2,
  VolumeX,
  Sparkles,
  LockKeyhole,
  Activity,
  ArrowUpRight,
  CreditCard,
  Landmark,
  RefreshCw,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";

const panel =
  "min-w-0 rounded-[24px] border border-white/[0.08] bg-[#0A1424]/85 shadow-[0_18px_55px_rgba(0,0,0,0.22)] backdrop-blur-2xl sm:rounded-[28px]";

function formatSound(enabled) {
  return enabled ? "Mute sound effects" : "Enable sound effects";
}

function StatCard({ icon: Icon, title, value, subtitle, accent, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      whileHover={{ y: -4 }}
      className="group relative min-w-0 overflow-hidden rounded-[22px] border border-white/[0.08] bg-gradient-to-br from-[#101E32] to-[#091321] p-4 shadow-[0_12px_35px_rgba(0,0,0,0.18)] sm:p-5"
    >
      <div className={`absolute -right-8 -top-8 h-24 w-24 rounded-full ${accent} opacity-[0.08] blur-2xl transition group-hover:opacity-20`} />

      <div className="relative flex items-center justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.08] ${accent}`}>
          <Icon size={21} />
        </div>
        <Activity size={17} className="text-slate-600" />
      </div>

      <p className="relative mt-5 text-xs font-medium text-slate-400">
        {title}
      </p>

      <p className="relative mt-1 break-words text-lg font-black tracking-tight text-white">
        {value}
      </p>

      <p className="relative mt-1 text-[10px] leading-5 text-slate-500">
        {subtitle}
      </p>
    </motion.div>
  );
}

function ActionCard({ to, icon: Icon, title, description, primary, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`group relative flex min-h-[76px] min-w-0 items-center gap-3 overflow-hidden rounded-2xl border p-3.5 transition duration-300 active:scale-[0.97] sm:p-4 ${
        primary
          ? "border-emerald-300/20 bg-gradient-to-r from-[#00B887] to-[#00D99A] text-[#031B16] shadow-[0_8px_30px_rgba(0,217,154,0.16)] hover:shadow-[0_10px_38px_rgba(0,217,154,0.25)]"
          : "border-blue-300/15 bg-[#11233A] text-white hover:border-blue-300/35 hover:bg-[#142B47]"
      }`}
    >
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
        primary ? "bg-black/10" : "border border-blue-300/15 bg-blue-400/10 text-blue-300"
      }`}>
        <Icon size={21} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-extrabold">{title}</p>
        <p className={`mt-1 text-[10px] leading-4 ${
          primary ? "text-[#063C2D]/80" : "text-slate-400"
        }`}>
          {description}
        </p>
      </div>

      <ArrowUpRight
        size={18}
        className={`shrink-0 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 ${
          primary ? "text-[#063C2D]" : "text-blue-300"
        }`}
      />
    </Link>
  );
}

export default function WalletPage() {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const playSound = useCallback(() => {
    if (!soundEnabled) return;

    try {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContextClass) return;

      const audio = new AudioContextClass();
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(680, audio.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        920,
        audio.currentTime + 0.07
      );

      gain.gain.setValueAtTime(0.0001, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        0.045,
        audio.currentTime + 0.015
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audio.currentTime + 0.12
      );

      oscillator.connect(gain);
      gain.connect(audio.destination);

      oscillator.start();
      oscillator.stop(audio.currentTime + 0.13);
      oscillator.onended = () => audio.close();
    } catch {
      // Sound is optional. Wallet functionality must work without it.
    }
  }, [soundEnabled]);

  const toggleSound = () => {
    setSoundEnabled((current) => !current);
  };

  const maskedBalance = "••••••";

  return (
    <div className="relative isolate min-w-0 space-y-6 overflow-hidden pb-10 sm:space-y-8">
      {/* Ambient background lighting */}
      <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-72 w-72 rounded-full bg-blue-500/[0.07] blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 top-[480px] -z-10 h-72 w-72 rounded-full bg-emerald-400/[0.05] blur-[100px]" />

      {/* Heading and controls */}
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <SectionHeading
            eyebrow="Private Financial Hub"
            title="My Wallet"
            description="Your funds, deposits and withdrawal center."
          />
        </div>

        <div className="mt-2 flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setBalanceVisible((current) => !current);
              playSound();
            }}
            aria-label={balanceVisible ? "Hide balance" : "Show balance"}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#101E32] text-slate-300 transition hover:border-blue-400/30 hover:text-white active:scale-95"
          >
            {balanceVisible ? <Eye size={18} /> : <EyeOff size={18} />}
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={formatSound(soundEnabled)}
            title={formatSound(soundEnabled)}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border transition active:scale-95 ${
              soundEnabled
                ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                : "border-white/10 bg-[#101E32] text-slate-400"
            }`}
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        </div>
      </div>

      {/* Main wallet card */}
      <motion.section
        initial={{ opacity: 0, y: 24, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="group relative isolate min-w-0 overflow-hidden rounded-[28px] border border-blue-300/20 bg-[#071426] p-5 shadow-[0_25px_80px_rgba(0,0,0,0.42)] sm:rounded-[34px] sm:p-7"
      >
        {/* Card lighting */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(0,145,255,0.22),transparent_48%),radial-gradient(ellipse_at_bottom_left,rgba(0,217,154,0.11),transparent_45%)]" />

        <motion.div
          animate={{ x: [0, 18, 0], y: [0, -10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-20 -top-24 -z-10 h-64 w-64 rounded-full border border-blue-300/[0.07] bg-blue-400/[0.04] blur-2xl"
        />

        <div className="pointer-events-none absolute right-5 top-5 -z-10 text-white/[0.035] sm:right-8 sm:top-7">
          <Wallet size={145} strokeWidth={0.8} />
        </div>

        <div className="relative">
          {/* Wallet identity */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-300/20 bg-blue-400/10 text-blue-300 shadow-[0_0_28px_rgba(0,145,255,0.12)]">
                <Wallet size={24} />
              </div>

              <div>
                <p className="text-sm font-black tracking-wide text-white">
                  SPL TRADEX PRO
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-200/55">
                  Main USD Wallet
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/[0.07] px-3 py-2 text-[9px] font-bold uppercase tracking-wider text-amber-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-300" />
              Backend Pending
            </span>
          </div>

          {/* Balance */}
          <div className="mt-9">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <CircleDollarSign size={16} className="text-blue-300" />
              Available Balance
            </div>

            <motion.h2
              key={balanceVisible ? "visible" : "hidden"}
              initial={{ opacity: 0.5, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 break-words text-[clamp(1.7rem,7vw,3.25rem)] font-black tracking-tight text-white"
            >
              {balanceVisible ? "USD — Not Connected" : maskedBalance}
            </motion.h2>

            <p className="mt-3 max-w-md text-xs leading-6 text-slate-400">
              Your verified wallet balance will appear here after secure
              wallet integration. No estimated or artificial balance is shown.
            </p>
          </div>

          {/* Wallet summary */}
          <div className="mt-7 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/[0.09] bg-white/[0.045] p-4 backdrop-blur-xl">
              <div className="flex items-center gap-2 text-slate-400">
                <ArrowDownToLine size={15} className="text-emerald-300" />
                <span className="text-[11px]">Total Deposits</span>
              </div>
              <p className="mt-3 break-words text-base font-extrabold text-white">
                Not Available
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.09] bg-white/[0.045] p-4 backdrop-blur-xl">
              <div className="flex items-center gap-2 text-slate-400">
                <ArrowUpFromLine size={15} className="text-blue-300" />
                <span className="text-[11px]">Total Withdrawals</span>
              </div>
              <p className="mt-3 break-words text-base font-extrabold text-white">
                Not Available
              </p>
            </div>
          </div>

          {/* Main actions */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <ActionCard
              to="/wallet/add-money"
              icon={ArrowDownToLine}
              title="Add Money"
              description="Deposit funds into your wallet"
              primary
              onClick={playSound}
            />

            <ActionCard
              to="/wallet/withdraw"
              icon={ArrowUpFromLine}
              title="Withdraw Funds"
              description="Request a wallet withdrawal"
              onClick={playSound}
            />
          </div>

          <div className="mt-5 flex items-center gap-2 border-t border-white/[0.08] pt-4 text-[10px] text-slate-500">
            <ShieldCheck size={14} className="shrink-0 text-emerald-300" />
            Secure wallet interface · Verified balance pending
            <LockKeyhole size={13} className="ml-auto shrink-0" />
          </div>
        </div>
      </motion.section>

      {/* Section heading */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-300">
            Wallet Overview
          </p>
          <h2 className="mt-1 text-lg font-black text-white sm:text-xl">
            Financial Summary
          </h2>
        </div>
        <Sparkles size={20} className="text-blue-300/70" />
      </div>

      {/* Statistics */}
      <section className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <StatCard
          icon={CircleDollarSign}
          title="Available USD"
          value="Not Connected"
          subtitle="Verified wallet balance"
          accent="bg-blue-400/10 text-blue-300"
          delay={0.08}
        />

        <StatCard
          icon={ArrowDownToLine}
          title="Deposit History"
          value="Not Available"
          subtitle="Payment records pending"
          accent="bg-emerald-400/10 text-emerald-300"
          delay={0.14}
        />

        <StatCard
          icon={ArrowUpFromLine}
          title="Withdrawal History"
          value="Not Available"
          subtitle="Payout records pending"
          accent="bg-violet-400/10 text-violet-300"
          delay={0.2}
        />
      </section>

      {/* Transaction history */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2 }}
        className={`${panel} p-4 sm:p-6`}
      >
        <div className="flex min-w-0 items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-300">
              Account Activity
            </p>
            <h2 className="mt-1 text-lg font-black text-white">
              Transaction History
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Your verified wallet activity.
            </p>
          </div>

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-300/15 bg-blue-400/10 text-blue-300">
            <ReceiptText size={22} />
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center rounded-2xl border border-dashed border-white/10 bg-[#071321]/80 px-4 py-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-300/10 bg-blue-400/[0.07] text-blue-300/70">
            <History size={30} />
          </div>

          <h3 className="mt-4 text-sm font-extrabold text-white">
            No Transaction Records
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-slate-400">
            Deposit and withdrawal records will appear here after secure
            backend integration.
          </p>
        </div>
      </motion.section>

      {/* Wallet security */}
      <section className="relative overflow-hidden rounded-[24px] border border-emerald-300/15 bg-gradient-to-br from-[#0A211F] to-[#091923] p-5 sm:rounded-[28px] sm:p-6">
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald-400/[0.07] blur-3xl" />

        <div className="relative flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-400/10 text-emerald-300">
            <ShieldCheck size={23} />
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-300">
              Protection Layer
            </p>
            <h3 className="mt-1 font-extrabold text-white">
              Wallet Security
            </h3>
          </div>
        </div>

        <div className="relative mt-5 space-y-3">
          {[
            "All wallet credits must be verified on the secure backend.",
            "INR-to-USD rates and conversion records must be stored for every deposit.",
            "Payment verification and duplicate transaction protection are required.",
            "Payment secrets must never be exposed in frontend code.",
          ].map((item) => (
            <div key={item} className="flex items-start gap-3">
              <ShieldCheck size={16} className="mt-1 shrink-0 text-emerald-300" />
              <p className="text-xs leading-6 text-slate-300">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Payment architecture */}
      <section className={`${panel} p-4 sm:p-5`}>
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-300">
          Wallet Infrastructure
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3">
            <Landmark size={20} className="text-blue-300" />
            <p className="mt-3 text-xs font-bold text-white">INR Payments</p>
            <p className="mt-1 text-[10px] text-slate-500">
              Provider verification required
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3">
            <RefreshCw size={20} className="text-emerald-300" />
            <p className="mt-3 text-xs font-bold text-white">USD Conversion</p>
            <p className="mt-1 text-[10px] text-slate-500">
              Verified exchange rate required
            </p>
          </div>
        </div>
      </section>

      {/* Support */}
      <Link
        to="/profile"
        onClick={playSound}
        className="group flex min-w-0 items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#0A1424] p-4 transition duration-300 hover:border-blue-300/25 hover:bg-[#101E32] active:scale-[0.99]"
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-300/15 bg-blue-400/10 text-blue-300">
          <CircleHelp size={21} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-white">
            Need Wallet Assistance?
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Visit your profile for support information.
          </p>
        </div>

        <ChevronRight
          size={19}
          className="shrink-0 text-slate-500 transition group-hover:translate-x-1 group-hover:text-blue-300"
        />
      </Link>

      <p className="text-center text-[10px] leading-5 text-slate-600">
        SPL TRADEX PRO · Secure Financial Interface
      </p>
    </div>
  );
}
