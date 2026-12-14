
import React, { useCallback, useState } from "react";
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
  Activity,
  Clock3,
  ShieldAlert,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading.jsx";

const panel =
  "rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-card)] shadow-[var(--tx-shadow-card)]";

function WalletStat({ icon: Icon, label, value, detail, accent, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35 }}
      className={`${panel} min-w-0 p-4 sm:p-5`}
    >
      <div className="flex items-center justify-between">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${accent}`}>
          <Icon size={19} />
        </div>

        <span className="h-1.5 w-1.5 rounded-full bg-[var(--tx-muted)]" />
      </div>

      <p className="mt-5 text-xs font-medium text-[var(--tx-secondary)]">
        {label}
      </p>

      <p className="mt-1 break-words text-lg font-bold text-[var(--tx-text)]">
        {value}
      </p>

      <p className="mt-1 text-[10px] text-[var(--tx-muted)]">
        {detail}
      </p>
    </motion.div>
  );
}

function WalletAction({
  to,
  icon: Icon,
  title,
  subtitle,
  primary = false,
  onClick,
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`group flex min-h-[76px] min-w-0 items-center gap-3 rounded-xl border p-3 transition duration-300 active:scale-[0.98] sm:p-4 ${
        primary
          ? "tx-button-primary border-transparent shadow-lg"
          : "border-[var(--tx-border)] bg-[var(--tx-card-elevated)] text-[var(--tx-text)] hover:border-[var(--tx-blue)]"
      }`}
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
          primary
            ? "bg-white/15"
            : "bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]"
        }`}
      >
        <Icon size={21} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold">{title}</p>

        <p
          className={`mt-1 text-[10px] ${
            primary ? "text-white/75" : "text-[var(--tx-secondary)]"
          }`}
        >
          {subtitle}
        </p>
      </div>

      <ArrowUpRight
        size={17}
        className="shrink-0 opacity-60 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
      oscillator.frequency.setValueAtTime(620, audio.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        820,
        audio.currentTime + 0.07
      );

      gain.gain.setValueAtTime(0.0001, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        0.035,
        audio.currentTime + 0.015
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audio.currentTime + 0.11
      );

      oscillator.connect(gain);
      gain.connect(audio.destination);

      oscillator.start();
      oscillator.stop(audio.currentTime + 0.12);
      oscillator.onended = () => audio.close();
    } catch {
      // Optional sound.
    }
  }, [soundEnabled]);

  return (
    <div className="relative min-w-0 space-y-6 pb-10 sm:space-y-8">
      <div className="pointer-events-none absolute -right-28 top-28 -z-10 h-72 w-72 rounded-full bg-[var(--tx-blue)]/[0.07] blur-[100px]" />

      {/* Page Heading */}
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
          onClick={() => setSoundEnabled((value) => !value)}
          aria-label={soundEnabled ? "Mute sound" : "Enable sound"}
          className="mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--tx-border)] bg-[var(--tx-card)] text-[var(--tx-secondary)] transition hover:border-[var(--tx-blue)] active:scale-95"
        >
          {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
      </div>

      {/* Main Wallet Card */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative isolate overflow-hidden rounded-[26px] border border-[var(--tx-blue)]/20 bg-[var(--tx-card)] p-5 shadow-[var(--tx-shadow-card)] sm:rounded-[30px] sm:p-7"
      >
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,var(--tx-blue)_0%,transparent_48%)] opacity-[0.13]" />

        <div className="pointer-events-none absolute -right-12 -top-16 -z-10 h-56 w-56 rounded-full border border-[var(--tx-blue)]/20" />

        <div className="pointer-events-none absolute -right-2 -top-8 -z-10 h-40 w-40 rounded-full border border-[var(--tx-blue)]/15" />

        <div className="relative">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] text-[var(--tx-blue)]">
                <CreditCard size={22} />
              </div>

              <div className="min-w-0">
                <p className="text-sm font-bold tracking-wide text-[var(--tx-text)]">
                  SPL TRADEX PRO
                </p>

                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--tx-secondary)]">
                  Private Wallet
                </p>
              </div>
            </div>

            <span className="shrink-0 rounded-full border border-[var(--tx-warning)]/30 bg-[var(--tx-warning)]/10 px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-wider text-[var(--tx-warning)]">
              Not Connected
            </span>
          </div>

          <div className="mt-9">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-medium text-[var(--tx-secondary)]">
                Total Available Balance
              </p>

              <button
                type="button"
                onClick={() => {
                  setBalanceVisible((value) => !value);
                  playSound();
                }}
                aria-label={balanceVisible ? "Hide balance" : "Show balance"}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] text-[var(--tx-secondary)] transition hover:border-[var(--tx-blue)] active:scale-95"
              >
                {balanceVisible ? <Eye size={17} /> : <EyeOff size={17} />}
              </button>
            </div>

            <motion.h2
              key={balanceVisible ? "shown" : "hidden"}
              initial={{ opacity: 0.5, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 break-words text-[clamp(1.8rem,7vw,3.1rem)] font-semibold tracking-tight text-[var(--tx-text)]"
            >
              {balanceVisible ? "USD — Not Connected" : "••••••"}
            </motion.h2>

            <p className="mt-2 text-xs leading-6 text-[var(--tx-secondary)]">
              Your verified wallet balance will appear here after secure
              backend integration.
            </p>
          </div>

          <div className="my-6 h-px bg-[var(--tx-border)]" />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-2 text-[var(--tx-secondary)]">
                <ArrowDownToLine size={15} className="text-[var(--tx-success)]" />
                <span className="text-[11px]">Total Deposits</span>
              </div>

              <p className="mt-2 text-sm font-bold text-[var(--tx-text)]">
                Not Available
              </p>
            </div>

            <div className="border-l border-[var(--tx-border)] pl-4">
              <div className="flex items-center gap-2 text-[var(--tx-secondary)]">
                <ArrowUpFromLine size={15} className="text-[var(--tx-blue)]" />
                <span className="text-[11px]">Total Withdrawals</span>
              </div>

              <p className="mt-2 text-sm font-bold text-[var(--tx-text)]">
                Not Available
              </p>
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

          <div className="mt-5 flex items-center gap-2 text-[10px] text-[var(--tx-muted)]">
            <LockKeyhole size={13} className="text-[var(--tx-success)]" />
            Secure wallet interface
            <span className="ml-auto">USD Base Wallet</span>
          </div>
        </div>
      </motion.section>

      {/* Financial Summary */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--tx-blue)]">
              Account Overview
            </p>

            <h2 className="mt-1 text-lg font-bold text-[var(--tx-text)]">
              Financial Summary
            </h2>
          </div>

          <Sparkles size={19} className="text-[var(--tx-muted)]" />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <WalletStat
            icon={CircleDollarSign}
            label="Available USD"
            value="Not Connected"
            detail="Verified balance"
            accent="bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]"
            delay={0.08}
          />

          <WalletStat
            icon={ArrowDownToLine}
            label="Deposit History"
            value="Not Available"
            detail="Verified payment records"
            accent="bg-[var(--tx-success)]/10 text-[var(--tx-success)]"
            delay={0.13}
          />

          <WalletStat
            icon={ArrowUpFromLine}
            label="Withdrawal History"
            value="Not Available"
            detail="Verified payout records"
            accent="bg-[var(--tx-purple)]/10 text-[var(--tx-purple)]"
            delay={0.18}
          />
        </div>
      </section>

      {/* Transaction History */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={`${panel} p-4 sm:p-6`}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--tx-blue)]">
              Wallet Records
            </p>

            <h2 className="mt-1 text-lg font-bold text-[var(--tx-text)]">
              Transaction History
            </h2>

            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              Your verified wallet activity.
            </p>
          </div>

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] text-[var(--tx-blue)]">
            <ReceiptText size={21} />
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center rounded-xl border border-dashed border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] px-4 py-9 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-card)] text-[var(--tx-secondary)]">
            <History size={27} />
          </div>

          <h3 className="mt-4 text-sm font-bold text-[var(--tx-text)]">
            No Transaction Records
          </h3>

          <p className="mt-2 max-w-sm text-xs leading-6 text-[var(--tx-secondary)]">
            Verified deposit and withdrawal records will appear here
            after secure wallet integration.
          </p>
        </div>
      </motion.section>

      {/* Wallet Protection */}
      <section className={`${panel} overflow-hidden`}>
        <div className="border-b border-[var(--tx-border)] p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--tx-success)]/20 bg-[var(--tx-success)]/10 text-[var(--tx-success)]">
              <ShieldCheck size={21} />
            </div>

            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--tx-success)]">
                Protection
              </p>

              <h3 className="mt-1 text-sm font-bold text-[var(--tx-text)]">
                Wallet Security
              </h3>
            </div>
          </div>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          {[
            "Wallet credits must be verified on the secure backend.",
            "INR-to-USD conversion records must be stored for every deposit.",
            "Duplicate payment protection is required.",
            "Payment secrets must never be exposed in frontend code.",
          ].map((item) => (
            <div key={item} className="flex items-start gap-3">
              <ShieldCheck
                size={16}
                className="mt-0.5 shrink-0 text-[var(--tx-success)]"
              />

              <p className="text-xs leading-5 text-[var(--tx-secondary)]">
                {item}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Payment Infrastructure */}
      <section className={`${panel} p-4 sm:p-5`}>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--tx-secondary)]">
              Payment Infrastructure
            </p>

            <h3 className="mt-1 text-base font-bold text-[var(--tx-text)]">
              Payment Services
            </h3>
          </div>

          <Activity size={19} className="text-[var(--tx-muted)]" />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] p-3 sm:p-4">
            <Landmark size={20} className="text-[var(--tx-blue)]" />

            <p className="mt-3 text-xs font-bold text-[var(--tx-text)]">
              INR Payments
            </p>

            <p className="mt-1 text-[10px] leading-4 text-[var(--tx-secondary)]">
              Provider integration pending
            </p>
          </div>

          <div className="rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] p-3 sm:p-4">
            <RefreshCw size={20} className="text-[var(--tx-success)]" />

            <p className="mt-3 text-xs font-bold text-[var(--tx-text)]">
              USD Conversion
            </p>

            <p className="mt-1 text-[10px] leading-4 text-[var(--tx-secondary)]">
              Verified exchange rate required
            </p>
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="rounded-2xl border border-[var(--tx-warning)]/20 bg-[var(--tx-warning)]/[0.06] p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <ShieldAlert
            size={20}
            className="mt-0.5 shrink-0 text-[var(--tx-warning)]"
          />

          <div>
            <h3 className="text-sm font-bold text-[var(--tx-text)]">
              Wallet Integration Pending
            </h3>

            <p className="mt-2 text-xs leading-6 text-[var(--tx-secondary)]">
              Deposit, withdrawal and balance operations must be
              connected to verified backend services before real
              financial transactions are enabled.
            </p>
          </div>
        </div>
      </section>

      {/* Support */}
      <Link
        to="/profile"
        onClick={playSound}
        className="group flex items-center gap-3 rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-card)] p-4 shadow-[var(--tx-shadow-card)] transition hover:border-[var(--tx-blue)] active:scale-[0.99]"
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] text-[var(--tx-blue)]">
          <CircleHelp size={20} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-[var(--tx-text)]">
            Need Wallet Assistance?
          </p>

          <p className="mt-1 text-xs text-[var(--tx-secondary)]">
            Visit your profile for support information.
          </p>
        </div>

        <ChevronRight
          size={18}
          className="text-[var(--tx-muted)] transition group-hover:translate-x-1 group-hover:text-[var(--tx-blue)]"
        />
      </Link>

      <p className="text-center text-[10px] text-[var(--tx-muted)]">
        SPL TRADEX PRO · Private Financial Interface
      </p>
    </div>
  );
}
