
import React, { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Wallet,
  ArrowDownToLine,
  ArrowUpFromLine,
  ShieldCheck,
  CircleDollarSign,
  History,
  ReceiptText,
  CircleHelp,
  ChevronRight,
  Eye,
  EyeOff,
  Volume2,
  VolumeX,
  LockKeyhole,
  Landmark,
  RefreshCw,
  ArrowUpRight,
  CreditCard,
  Sparkles,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";

const panel =
  "rounded-2xl border border-white/[0.09] bg-[#111820] shadow-[0_12px_35px_rgba(0,0,0,0.22)] sm:rounded-3xl";

function WalletStat({ icon: Icon, label, value, detail, accent, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      whileTap={{ scale: 0.985 }}
      className={`${panel} min-w-0 p-4 sm:p-5`}
    >
      <div className="flex items-center justify-between">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${accent}`}>
          <Icon size={19} />
        </div>
        <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
      </div>

      <p className="mt-5 text-xs font-medium text-slate-400">{label}</p>
      <p className="mt-1 break-words text-lg font-bold text-white">{value}</p>
      <p className="mt-1 text-[10px] text-slate-500">{detail}</p>
    </motion.div>
  );
}

function WalletAction({ to, icon: Icon, title, subtitle, primary, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`group flex min-h-[68px] min-w-0 items-center gap-3 rounded-xl border p-3 transition duration-300 active:scale-[0.98] sm:p-4 ${
        primary
          ? "border-blue-400/30 bg-[#1557A5] text-white hover:bg-[#1A66BF]"
          : "border-white/10 bg-[#151F2A] text-white hover:border-blue-400/30 hover:bg-[#192735]"
      }`}
    >
      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
        primary ? "bg-white/10" : "bg-white/[0.06] text-blue-300"
      }`}>
        <Icon size={20} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold">{title}</p>
        <p className={`mt-1 text-[10px] ${primary ? "text-blue-100" : "text-slate-400"}`}>
          {subtitle}
        </p>
      </div>

      <ArrowUpRight size={17} className="shrink-0 opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

export default function WalletPage() {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const playSound = useCallback(() => {
    if (!soundEnabled) return;

    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;

      const audio = new AudioContextClass();
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(620, audio.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(820, audio.currentTime + 0.07);

      gain.gain.setValueAtTime(0.0001, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.035, audio.currentTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.11);

      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start();
      oscillator.stop(audio.currentTime + 0.12);
      oscillator.onended = () => audio.close();
    } catch {
      // Audio is optional.
    }
  }, [soundEnabled]);

  return (
    <div className="relative min-w-0 space-y-6 pb-10 sm:space-y-8">
      {/* Subtle page background */}
      <div className="pointer-events-none absolute -right-32 top-32 -z-10 h-72 w-72 rounded-full bg-blue-500/[0.045] blur-[100px]" />

      {/* Page heading */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <SectionHeading
            eyebrow="Financial Management"
            title="My Wallet"
            description="Manage your funds and wallet activity."
          />
        </div>

        <button
          type="button"
          onClick={() => {
            setSoundEnabled((value) => !value);
          }}
          aria-label={soundEnabled ? "Mute sound" : "Enable sound"}
          className="mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#151E28] text-slate-300 transition hover:border-blue-400/30 active:scale-95"
        >
          {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
      </div>

      {/* Platinum wallet card */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="relative isolate overflow-hidden rounded-[25px] border border-[#8797A9]/25 bg-[#151D27] p-5 shadow-[0_24px_65px_rgba(0,0,0,0.35)] sm:rounded-[30px] sm:p-7"
      >
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(120deg,rgba(255,255,255,0.035),transparent_42%,rgba(50,112,180,0.09))]" />

        <div className="pointer-events-none absolute -right-10 -top-16 -z-10 h-56 w-56 rounded-full border border-white/[0.045]" />
        <div className="pointer-events-none absolute -right-2 -top-8 -z-10 h-40 w-40 rounded-full border border-white/[0.045]" />

        <div className="relative">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-slate-200">
                <CreditCard size={22} />
              </div>

              <div>
                <p className="text-sm font-bold tracking-wide text-white">
                  SPL TRADEX PRO
                </p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Private Wallet
                </p>
              </div>
            </div>

            <div className="rounded-full border border-amber-300/20 bg-amber-300/[0.06] px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-amber-300">
              Integration Pending
            </div>
          </div>

          <div className="mt-9">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-medium text-slate-400">
                Total Available Balance
              </p>

              <button
                type="button"
                onClick={() => {
                  setBalanceVisible((value) => !value);
                  playSound();
                }}
                aria-label={balanceVisible ? "Hide balance" : "Show balance"}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition hover:bg-white/10 active:scale-95"
              >
                {balanceVisible ? <Eye size={17} /> : <EyeOff size={17} />}
              </button>
            </div>

            <motion.h2
              key={balanceVisible ? "shown" : "hidden"}
              initial={{ opacity: 0.5, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 break-words text-[clamp(1.8rem,7vw,3.1rem)] font-semibold tracking-tight text-white"
            >
              {balanceVisible ? "USD — Not Connected" : "••••••"}
            </motion.h2>

            <p className="mt-2 text-xs leading-6 text-slate-400">
              Your verified balance will be displayed after secure wallet integration.
            </p>
          </div>

          <div className="my-6 h-px bg-gradient-to-r from-white/20 via-white/10 to-transparent" />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-2 text-slate-400">
                <ArrowDownToLine size={15} className="text-emerald-400" />
                <span className="text-[11px]">Total Deposits</span>
              </div>
              <p className="mt-2 text-sm font-bold text-white">Not Available</p>
            </div>

            <div className="border-l border-white/10 pl-4">
              <div className="flex items-center gap-2 text-slate-400">
                <ArrowUpFromLine size={15} className="text-blue-300" />
                <span className="text-[11px]">Total Withdrawals</span>
              </div>
              <p className="mt-2 text-sm font-bold text-white">Not Available</p>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <WalletAction
              to="/wallet/add-money"
              icon={ArrowDownToLine}
              title="Add Money"
              subtitle="Deposit funds"
              primary
              onClick={playSound}
            />

            <WalletAction
              to="/wallet/withdraw"
              icon={ArrowUpFromLine}
              title="Withdraw"
              subtitle="Request payout"
              onClick={playSound}
            />
          </div>

          <div className="mt-5 flex items-center gap-2 text-[10px] text-slate-500">
            <LockKeyhole size={13} className="text-emerald-400" />
            Secure wallet interface
            <span className="ml-auto">USD Base Wallet</span>
          </div>
        </div>
      </motion.section>

      {/* Financial overview */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-300">
              Account Overview
            </p>
            <h2 className="mt-1 text-lg font-bold text-white">
              Financial Summary
            </h2>
          </div>
          <Sparkles size={19} className="text-slate-500" />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <WalletStat
            icon={CircleDollarSign}
            label="Available USD"
            value="Not Connected"
            detail="Verified balance"
            accent="bg-blue-400/10 text-blue-300"
            delay={0.08}
          />
          <WalletStat
            icon={ArrowDownToLine}
            label="Deposit History"
            value="Not Available"
            detail="Payment records pending"
            accent="bg-emerald-400/10 text-emerald-300"
            delay={0.13}
          />
          <WalletStat
            icon={ArrowUpFromLine}
            label="Withdrawal History"
            value="Not Available"
            detail="Payout records pending"
            accent="bg-violet-400/10 text-violet-300"
            delay={0.18}
          />
        </div>
      </section>

      {/* Transactions */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={`${panel} p-4 sm:p-6`}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-blue-300">
              Wallet Records
            </p>
            <h2 className="mt-1 text-lg font-bold text-white">
              Transaction History
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Your verified wallet activity.
            </p>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300">
            <ReceiptText size={21} />
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center rounded-xl border border-dashed border-white/10 bg-[#0C131B] px-4 py-9 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#17212D] text-slate-400">
            <History size={27} />
          </div>
          <h3 className="mt-4 text-sm font-bold text-white">
            No Transaction Records
          </h3>
          <p className="mt-2 max-w-sm text-xs leading-6 text-slate-400">
            Verified deposit and withdrawal records will appear here after secure backend integration.
          </p>
        </div>
      </motion.section>

      {/* Security */}
      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.07] text-emerald-300">
            <ShieldCheck size={21} />
          </div>
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-emerald-300">
              Protection
            </p>
            <h3 className="mt-1 text-sm font-bold text-white">
              Wallet Security
            </h3>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {[
            "Wallet credits must be verified on the secure backend.",
            "INR-to-USD conversion records must be stored for every deposit.",
            "Duplicate payment protection is required.",
            "Payment secrets must never be exposed in frontend code.",
          ].map((item) => (
            <div key={item} className="flex items-start gap-3">
              <ShieldCheck size={15} className="mt-1 shrink-0 text-emerald-400" />
              <p className="text-xs leading-5 text-slate-400">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Payment architecture */}
      <section className={`${panel} p-4 sm:p-5`}>
        <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
          Payment Infrastructure
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/[0.08] bg-[#0D151E] p-3">
            <Landmark size={20} className="text-blue-300" />
            <p className="mt-3 text-xs font-bold text-white">INR Payments</p>
            <p className="mt-1 text-[10px] leading-4 text-slate-500">
              Provider integration pending
            </p>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#0D151E] p-3">
            <RefreshCw size={20} className="text-emerald-300" />
            <p className="mt-3 text-xs font-bold text-white">USD Conversion</p>
            <p className="mt-1 text-[10px] leading-4 text-slate-500">
              Verified exchange rate required
            </p>
          </div>
        </div>
      </section>

      {/* Support */}
      <Link
        to="/profile"
        onClick={playSound}
        className="group flex items-center gap-3 rounded-2xl border border-white/[0.09] bg-[#111820] p-4 transition hover:border-blue-400/30 active:scale-[0.99]"
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-blue-300">
          <CircleHelp size={20} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-white">
            Need Wallet Assistance?
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Visit your profile for support information.
          </p>
        </div>

        <ChevronRight size={18} className="text-slate-500 transition group-hover:translate-x-1 group-hover:text-blue-300" />
      </Link>

      <p className="text-center text-[10px] text-slate-600">
        SPL TRADEX PRO · Private Financial Interface
      </p>
    </div>
  );
}
