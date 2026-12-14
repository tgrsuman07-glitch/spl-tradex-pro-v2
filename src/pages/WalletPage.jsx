
import React, { useCallback, useEffect, useState } from "react";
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
  LockKeyhole,
  CreditCard,
  RefreshCw,
  Sparkles,
  Activity,
  Clock3,
  AlertCircle,
  TrendingUp,
  ArrowDownLeft,
  ArrowUpRight,
} from "lucide-react";

import { useAuth } from "../context/AuthContext.jsx";
import { supabase } from "../lib/supabase.js";
import SectionHeading from "../components/SectionHeading.jsx";

const panel =
  "rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-card)] shadow-[var(--tx-shadow-card)]";

function formatMoney(value) {
  const amount = Number(value);

  if (!Number.isFinite(amount)) return "—";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatDate(value) {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function WalletStat({ icon: Icon, label, value, detail, accent }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`${panel} min-w-0 p-4 sm:p-5`}
    >
      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${accent}`}>
        <Icon size={19} />
      </div>

      <p className="mt-4 text-xs font-medium text-[var(--tx-secondary)]">
        {label}
      </p>

      <p className="mt-1 break-words text-lg font-extrabold text-[var(--tx-text)]">
        {value}
      </p>

      <p className="mt-1 text-[10px] text-[var(--tx-muted)]">
        {detail}
      </p>
    </motion.div>
  );
}

function WalletAction({ to, icon: Icon, title, subtitle, primary = false }) {
  return (
    <Link
      to={to}
      className={`group flex min-h-[76px] min-w-0 items-center gap-3 rounded-xl border p-3 transition duration-200 active:scale-[0.98] sm:p-4 ${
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

        <p className={`mt-1 text-[10px] ${
          primary ? "text-white/75" : "text-[var(--tx-secondary)]"
        }`}>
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

function TransactionRow({ transaction }) {
  const isCredit =
    String(transaction.transaction_type).toLowerCase() === "credit";

  const status = String(transaction.status || "unknown").toLowerCase();

  const statusClass =
    status === "completed"
      ? "text-[var(--tx-success)] bg-[var(--tx-success)]/10"
      : status === "pending"
        ? "text-[var(--tx-warning)] bg-[var(--tx-warning)]/10"
        : status === "failed"
          ? "text-[var(--tx-danger)] bg-[var(--tx-danger)]/10"
          : "text-[var(--tx-secondary)] bg-[var(--tx-bg-secondary)]";

  return (
    <div className="flex min-w-0 items-center gap-3 border-b border-[var(--tx-border)] py-4 last:border-b-0">
      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
        isCredit
          ? "bg-[var(--tx-success)]/10 text-[var(--tx-success)]"
          : "bg-[var(--tx-danger)]/10 text-[var(--tx-danger)]"
      }`}>
        {isCredit ? <ArrowDownLeft size={19} /> : <ArrowUpRight size={19} />}
      </div>

      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-bold text-[var(--tx-text)]">
          {transaction.category || transaction.transaction_type || "Wallet Transaction"}
        </p>

        <p className="mt-1 text-[10px] text-[var(--tx-muted)]">
          {formatDate(transaction.created_at)}
        </p>
      </div>

      <div className="shrink-0 text-right">
        <p className={`text-sm font-extrabold ${
          isCredit ? "text-[var(--tx-success)]" : "text-[var(--tx-danger)]"
        }`}>
          {isCredit ? "+" : "−"}{formatMoney(transaction.amount)}
        </p>

        <span className={`mt-1 inline-block rounded-full px-2 py-1 text-[9px] font-bold uppercase ${statusClass}`}>
          {status}
        </span>
      </div>
    </div>
  );
}

export default function WalletPage() {
  const { user, isAuthenticated } = useAuth();

  const [balanceVisible, setBalanceVisible] = useState(true);
  const [wallet, setWallet] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadWallet = useCallback(async (manual = false) => {
    if (!user?.id) {
      setWallet(null);
      setTransactions([]);
      setLoading(false);
      setError("Please sign in to view your wallet.");
      return;
    }

    if (manual) setRefreshing(true);
    else setLoading(true);

    setError("");

    try {
      const [walletResult, transactionResult] = await Promise.all([
        supabase
          .from("wallet_accounts")
          .select("user_id, balance, total_earned, total_withdrawn")
          .eq("user_id", user.id)
          .maybeSingle(),

        supabase
          .from("wallet_transactions")
          .select("id, transaction_type, category, amount, status, created_at")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false })
          .limit(10),
      ]);

      if (walletResult.error) throw walletResult.error;
      if (transactionResult.error) throw transactionResult.error;

      setWallet(walletResult.data || null);
      setTransactions(transactionResult.data || []);
    } catch (err) {
      console.error("Wallet loading failed:", err);

      setError(
        "Wallet data load nahi hua. Connection aur database permissions check karo."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user?.id]);

  useEffect(() => {
    if (!isAuthenticated || !user?.id) {
      setWallet(null);
      setTransactions([]);
      setLoading(false);
      return;
    }

    loadWallet();
  }, [isAuthenticated, user?.id, loadWallet]);

  const balance = Number(wallet?.balance ?? 0);
  const totalEarned = Number(wallet?.total_earned ?? 0);
  const totalWithdrawn = Number(wallet?.total_withdrawn ?? 0);

  const hasWallet = Boolean(wallet);

  const displayValue = (value) => {
    if (!balanceVisible) return "••••••";

    return hasWallet ? formatMoney(value) : "Not Available";
  };

  return (
    <div className="relative min-w-0 space-y-6 pb-10 sm:space-y-8">
      <div className="pointer-events-none absolute -right-28 top-28 -z-10 h-72 w-72 rounded-full bg-[var(--tx-blue)]/[0.07] blur-[100px]" />

      {/* Heading */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <SectionHeading
            eyebrow="Financial Management"
            title="My Wallet"
            description="Manage your funds and verified wallet activity."
          />
        </div>

        <button
          type="button"
          onClick={() => loadWallet(true)}
          disabled={loading || refreshing}
          aria-label="Refresh wallet"
          className="mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--tx-border)] bg-[var(--tx-card)] text-[var(--tx-blue)] transition hover:border-[var(--tx-blue)] disabled:opacity-50"
        >
          <RefreshCw
            size={18}
            className={loading || refreshing ? "animate-spin" : ""}
          />
        </button>
      </div>

      {/* Main Wallet Card */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative isolate overflow-hidden rounded-[26px] border border-[var(--tx-blue)]/20 bg-[var(--tx-card)] p-5 shadow-[var(--tx-shadow-card)] sm:rounded-[30px] sm:p-7"
      >
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,var(--tx-blue)_0%,transparent_48%)] opacity-[0.13]" />

        <div className="pointer-events-none absolute -right-12 -top-16 -z-10 h-56 w-56 rounded-full border border-[var(--tx-blue)]/20" />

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

            <span className={`shrink-0 rounded-full border px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-wider ${
              hasWallet
                ? "border-[var(--tx-success)]/25 bg-[var(--tx-success)]/10 text-[var(--tx-success)]"
                : "border-[var(--tx-warning)]/30 bg-[var(--tx-warning)]/10 text-[var(--tx-warning)]"
            }`}>
              {loading ? "Loading" : hasWallet ? "Connected" : "Unavailable"}
            </span>
          </div>

          <div className="mt-9">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-medium text-[var(--tx-secondary)]">
                Total Available Balance
              </p>

              <button
                type="button"
                onClick={() => setBalanceVisible((value) => !value)}
                aria-label={balanceVisible ? "Hide balance" : "Show balance"}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] text-[var(--tx-secondary)] transition hover:border-[var(--tx-blue)]"
              >
                {balanceVisible ? <Eye size={17} /> : <EyeOff size={17} />}
              </button>
            </div>

            <motion.h2
              key={`${balanceVisible}-${balance}-${loading}`}
              initial={{ opacity: 0.5, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 break-words text-[clamp(1.8rem,7vw,3.1rem)] font-semibold tracking-tight text-[var(--tx-text)]"
            >
              {loading ? "Loading..." : displayValue(balance)}
            </motion.h2>

            <p className="mt-2 text-xs leading-6 text-[var(--tx-secondary)]">
              {hasWallet
                ? "Balance retrieved from your secure wallet account."
                : "Your wallet account balance is not currently available."}
            </p>
          </div>

          <div className="my-6 h-px bg-[var(--tx-border)]" />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-2 text-[var(--tx-secondary)]">
                <ArrowDownToLine size={15} className="text-[var(--tx-success)]" />
                <span className="text-[11px]">Total Earned</span>
              </div>

              <p className="mt-2 break-words text-sm font-bold text-[var(--tx-text)]">
                {loading ? "Loading..." : displayValue(totalEarned)}
              </p>
            </div>

            <div className="border-l border-[var(--tx-border)] pl-4">
              <div className="flex items-center gap-2 text-[var(--tx-secondary)]">
                <ArrowUpFromLine size={15} className="text-[var(--tx-blue)]" />
                <span className="text-[11px]">Total Withdrawn</span>
              </div>

              <p className="mt-2 break-words text-sm font-bold text-[var(--tx-text)]">
                {loading ? "Loading..." : displayValue(totalWithdrawn)}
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
            />

            <WalletAction
              to="/wallet/withdraw"
              icon={ArrowUpFromLine}
              title="Withdraw"
              subtitle="Request payout"
            />
          </div>

          <div className="mt-5 flex items-center gap-2 text-[10px] text-[var(--tx-muted)]">
            <LockKeyhole size={13} className="text-[var(--tx-success)]" />
            Secure wallet data
            <span className="ml-auto">USD Display</span>
          </div>
        </div>
      </motion.section>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 rounded-2xl border border-[var(--tx-danger)]/20 bg-[var(--tx-danger)]/[0.06] p-4">
          <AlertCircle size={19} className="mt-0.5 shrink-0 text-[var(--tx-danger)]" />

          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-[var(--tx-danger)]">
              Wallet information unavailable
            </p>

            <p className="mt-1 text-xs leading-5 text-[var(--tx-secondary)]">
              {error}
            </p>

            <button
              type="button"
              onClick={() => loadWallet(true)}
              className="mt-3 text-xs font-bold text-[var(--tx-blue)]"
            >
              Try again
            </button>
          </div>
        </div>
      )}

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
            label="Available Balance"
            value={loading ? "Loading..." : displayValue(balance)}
            detail="Verified wallet balance"
            accent="bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]"
          />

          <WalletStat
            icon={TrendingUp}
            label="Total Earned"
            value={loading ? "Loading..." : displayValue(totalEarned)}
            detail="Wallet earnings"
            accent="bg-[var(--tx-success)]/10 text-[var(--tx-success)]"
          />

          <WalletStat
            icon={ArrowUpFromLine}
            label="Total Withdrawn"
            value={loading ? "Loading..." : displayValue(totalWithdrawn)}
            detail="Recorded withdrawals"
            accent="bg-[var(--tx-purple)]/10 text-[var(--tx-purple)]"
          />
        </div>
      </section>

      {/* Transactions */}
      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[var(--tx-blue)]">
              Wallet Records
            </p>

            <h2 className="mt-1 text-lg font-bold text-[var(--tx-text)]">
              Recent Transactions
            </h2>

            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              Latest 10 recorded wallet transactions.
            </p>
          </div>

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] text-[var(--tx-blue)]">
            <ReceiptText size={21} />
          </div>
        </div>

        <div className="mt-4">
          {loading ? (
            <div className="flex flex-col items-center py-10 text-center">
              <RefreshCw size={25} className="animate-spin text-[var(--tx-blue)]" />

              <p className="mt-3 text-xs text-[var(--tx-secondary)]">
                Loading transaction history...
              </p>
            </div>
          ) : transactions.length > 0 ? (
            <div>
              {transactions.map((transaction) => (
                <TransactionRow
                  key={transaction.id}
                  transaction={transaction}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-xl border border-dashed border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] px-4 py-9 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-card)] text-[var(--tx-secondary)]">
                <History size={27} />
              </div>

              <h3 className="mt-4 text-sm font-bold text-[var(--tx-text)]">
                No Transaction Records
              </h3>

              <p className="mt-2 max-w-sm text-xs leading-6 text-[var(--tx-secondary)]">
                Your wallet transactions will appear here after they are
                recorded in the database.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Security */}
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
            "Wallet data is retrieved using your authenticated account.",
            "Wallet balance must only be modified by secure backend operations.",
            "Duplicate transaction protection is required.",
            "Payment credentials must never be exposed in frontend code.",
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

      {/* Wallet Status */}
      <section className="rounded-2xl border border-[var(--tx-warning)]/20 bg-[var(--tx-warning)]/[0.06] p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <Activity size={20} className="mt-0.5 shrink-0 text-[var(--tx-warning)]" />

          <div>
            <h3 className="text-sm font-bold text-[var(--tx-text)]">
              Payment Integration Status
            </h3>

            <p className="mt-2 text-xs leading-6 text-[var(--tx-secondary)]">
              Wallet reading is connected to Supabase. Deposit and withdrawal
              operations still require verified payment and payout services.
            </p>
          </div>
        </div>
      </section>

      {/* Support */}
      <Link
        to="/profile"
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
        SPL TRADEX PRO · Secure Wallet Interface
      </p>
    </div>
  );
}
