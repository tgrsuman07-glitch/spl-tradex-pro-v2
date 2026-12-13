
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowDownToLine,
  IndianRupee,
  CircleDollarSign,
  RefreshCw,
  CreditCard,
  Landmark,
  Globe2,
  ShieldCheck,
  LockKeyhole,
  Clock3,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";

const currencies = [
  { code: "INR", name: "Indian Rupee", symbol: "₹", icon: IndianRupee },
  { code: "USD", name: "US Dollar", symbol: "$", icon: CircleDollarSign },
];

const panel =
  "min-w-0 overflow-hidden rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

export default function AddMoneyPage() {
  const [currency, setCurrency] = useState("INR");
  const [amount, setAmount] = useState("");

  const selectedCurrency = currencies.find((item) => item.code === currency);
  const numericAmount = Number(amount);
  const validAmount =
    amount.trim() !== "" &&
    Number.isFinite(numericAmount) &&
    numericAmount > 0;

  const formattedAmount = useMemo(() => {
    if (!validAmount) return "—";
    return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(numericAmount);
  }, [currency, validAmount, numericAmount]);

  return (
    <div className="min-w-0 space-y-6 pb-8">
      <Link
        to="/wallet"
        className="inline-flex items-center gap-2 rounded-xl border border-tradex-border bg-tradex-card px-4 py-2.5 text-sm font-semibold text-tradex-secondary transition hover:border-tradex-electric/40 hover:text-white"
      >
        <ArrowLeft size={17} />
        Back to Wallet
      </Link>

      <SectionHeading
        eyebrow="Wallet Funding"
        title="Add Money"
        description="Choose a deposit currency and review your deposit details."
      />

      <section className="relative overflow-hidden rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-[#123C37] via-[#0B2829] to-[#071722] p-5 sm:rounded-[30px] sm:p-7">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="relative flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-400/10 text-emerald-300">
            <ArrowDownToLine size={27} />
          </div>
          <div>
            <p className="text-lg font-extrabold text-white">Secure Deposit Center</p>
            <p className="mt-1 text-xs text-emerald-100/60">
              INR and USD deposit interface
            </p>
          </div>
        </div>
        <div className="relative mt-5 inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-2 text-[11px] font-bold text-amber-300">
          <Clock3 size={14} />
          Payment Provider Pending
        </div>
      </section>

      <section className={`${panel} p-4 sm:p-6`}>
        <h2 className="text-lg font-extrabold text-white">Select Deposit Currency</h2>
        <p className="mt-1 text-xs text-tradex-secondary">
          Select the currency you want to deposit.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
          {currencies.map((item) => {
            const Icon = item.icon;
            const selected = currency === item.code;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => {
                  setCurrency(item.code);
                  setAmount("");
                }}
                aria-pressed={selected}
                className={`rounded-2xl border p-4 text-left transition ${
                  selected
                    ? "border-tradex-electric bg-tradex-blue/15"
                    : "border-tradex-border bg-tradex-elevated hover:border-tradex-electric/40"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                    selected ? "bg-tradex-blue text-white" : "bg-tradex-card text-tradex-secondary"
                  }`}>
                    <Icon size={22} />
                  </div>
                  {selected && <ShieldCheck size={18} className="text-tradex-green" />}
                </div>
                <p className="mt-3 text-sm font-extrabold text-white">{item.code}</p>
                <p className="mt-1 text-xs text-tradex-secondary">{item.name}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-6">
          <label htmlFor="deposit-amount" className="mb-2 block text-sm font-bold text-white">
            Deposit Amount ({currency})
          </label>
          <div className="flex items-center rounded-2xl border border-tradex-border bg-tradex-elevated px-4 focus-within:border-tradex-electric">
            <span className="text-lg font-bold text-tradex-electric">
              {selectedCurrency.symbol}
            </span>
            <input
              id="deposit-amount"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              placeholder="Enter amount"
              className="h-14 w-full min-w-0 bg-transparent px-3 text-base font-bold text-white outline-none placeholder:text-tradex-muted"
            />
          </div>
          <p className="mt-2 text-xs text-tradex-muted">
            Enter the amount you want to deposit.
          </p>
        </div>
      </section>

      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex items-center gap-2">
          <RefreshCw size={19} className="text-tradex-electric" />
          <h2 className="text-lg font-extrabold text-white">USD Conversion Preview</h2>
        </div>

        <div className="mt-5 space-y-4">
          <div className="flex flex-wrap justify-between gap-2 text-sm">
            <span className="text-tradex-secondary">Deposit Amount</span>
            <span className="font-bold text-white">{validAmount ? formattedAmount : "—"}</span>
          </div>
          <div className="flex flex-wrap justify-between gap-2 text-sm">
            <span className="text-tradex-secondary">Exchange Rate</span>
            <span className="font-bold text-tradex-warning">Awaiting Live Rate</span>
          </div>
          <div className="flex flex-wrap justify-between gap-2 text-sm">
            <span className="text-tradex-secondary">Conversion Fee</span>
            <span className="font-bold text-white">Not Calculated</span>
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-t border-tradex-border pt-4">
            <span className="font-bold text-white">Final USD Credit</span>
            <span className="text-lg font-black text-tradex-electric">Not Available</span>
          </div>
        </div>

        <p className="mt-4 text-xs leading-5 text-tradex-secondary">
          {currency === "INR"
            ? "INR will be converted into USD using a verified provider rate after payment confirmation."
            : "USD deposits will be credited only after verified payment confirmation."}
        </p>
      </section>

      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex items-center gap-2">
          <CreditCard size={19} className="text-tradex-electric" />
          <h2 className="text-lg font-extrabold text-white">Payment Method</h2>
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-tradex-border bg-tradex-elevated p-4">
          {currency === "INR" ? (
            <Landmark size={23} className="shrink-0 text-tradex-electric" />
          ) : (
            <Globe2 size={23} className="shrink-0 text-tradex-electric" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-white">
              {currency === "INR"
                ? "Authorized INR Payment Provider"
                : "Authorized USD Payment Provider"}
            </p>
            <p className="mt-1 text-xs text-tradex-secondary">
              Provider integration not connected
            </p>
          </div>
          <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-2 py-1 text-[10px] font-bold text-amber-300">
            Pending
          </span>
        </div>

        <button
          type="button"
          disabled
          className="mt-5 flex h-14 w-full cursor-not-allowed items-center justify-center gap-2 rounded-2xl border border-tradex-border bg-tradex-elevated px-4 text-sm font-extrabold text-tradex-muted"
        >
          <LockKeyhole size={17} />
          Deposit Service Coming Soon
        </button>

        <p className="mt-3 text-center text-xs leading-5 text-tradex-muted">
          Deposits will be activated after secure payment provider integration.
        </p>
      </section>

      <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.04] p-4">
        <div className="flex items-center gap-2 text-emerald-300">
          <ShieldCheck size={18} />
          <p className="text-sm font-bold">Deposit Security</p>
        </div>
        <p className="mt-2 text-xs leading-5 text-tradex-secondary">
          Never share your payment credentials or OTP. Wallet credits must be verified by the secure backend.
        </p>
      </div>
    </div>
  );
}
