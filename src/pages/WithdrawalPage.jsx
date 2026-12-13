
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpFromLine,
  ShieldCheck,
  LockKeyhole,
  Clock3,
  Landmark,
  Smartphone,
  CircleDollarSign,
  Info,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";

const panel =
  "min-w-0 overflow-hidden rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

export default function WithdrawalPage() {
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("bank");

  const numericAmount = Number(amount);
  const validAmount =
    amount.trim() !== "" &&
    Number.isFinite(numericAmount) &&
    numericAmount > 0;

  const methods = [
    {
      id: "bank",
      title: "Bank Transfer",
      description: "Withdraw to your verified bank account",
      icon: Landmark,
    },
    {
      id: "upi",
      title: "UPI",
      description: "Withdraw to your verified UPI ID",
      icon: Smartphone,
    },
  ];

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
        eyebrow="Wallet Payout Center"
        title="Withdraw Funds"
        description="Review your withdrawal preferences and security requirements."
      />

      <section className="relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#172D59] via-[#111D3B] to-[#091426] p-5 sm:rounded-[30px] sm:p-7">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="relative flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-300/20 bg-blue-400/10 text-blue-200">
            <ArrowUpFromLine size={27} />
          </div>
          <div>
            <p className="text-lg font-extrabold text-white">Secure Withdrawal Center</p>
            <p className="mt-1 text-xs text-blue-100/60">
              USD wallet payout interface
            </p>
          </div>
        </div>
        <div className="relative mt-5 inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-2 text-[11px] font-bold text-amber-300">
          <Clock3 size={14} />
          Withdrawal Backend Pending
        </div>
      </section>

      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex items-center gap-2">
          <CircleDollarSign size={20} className="text-tradex-electric" />
          <h2 className="text-lg font-extrabold text-white">Withdrawal Amount</h2>
        </div>

        <p className="mt-2 text-xs text-tradex-secondary">
          Your verified available balance will be checked by the backend before any withdrawal.
        </p>

        <label htmlFor="withdraw-amount" className="mb-2 mt-5 block text-sm font-bold text-white">
          Amount (USD)
        </label>

        <div className="flex items-center rounded-2xl border border-tradex-border bg-tradex-elevated px-4 focus-within:border-tradex-electric">
          <span className="text-lg font-bold text-tradex-electric">$</span>
          <input
            id="withdraw-amount"
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="Enter withdrawal amount"
            className="h-14 w-full min-w-0 bg-transparent px-3 text-base font-bold text-white outline-none placeholder:text-tradex-muted"
          />
        </div>

        {amount && !validAmount && (
          <p className="mt-2 text-xs text-tradex-danger">
            Enter a valid amount greater than zero.
          </p>
        )}

        <div className="mt-4 rounded-xl border border-tradex-border bg-tradex-elevated p-3">
          <div className="flex items-start gap-2 text-xs leading-5 text-tradex-secondary">
            <Info size={16} className="mt-0.5 shrink-0 text-tradex-electric" />
            <p>
              The available balance is currently not connected. The system must verify your actual balance before accepting a withdrawal.
            </p>
          </div>
        </div>
      </section>

      <section className={`${panel} p-4 sm:p-6`}>
        <h2 className="text-lg font-extrabold text-white">Select Payout Method</h2>
        <p className="mt-1 text-xs text-tradex-secondary">
          Choose your preferred withdrawal method.
        </p>

        <div className="mt-5 space-y-3">
          {methods.map((item) => {
            const Icon = item.icon;
            const selected = method === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMethod(item.id)}
                aria-pressed={selected}
                className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition ${
                  selected
                    ? "border-tradex-electric bg-tradex-blue/10"
                    : "border-tradex-border bg-tradex-elevated hover:border-tradex-electric/40"
                }`}
              >
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  selected ? "bg-tradex-blue text-white" : "bg-tradex-card text-tradex-secondary"
                }`}>
                  <Icon size={21} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-white">{item.title}</p>
                  <p className="mt-1 text-xs text-tradex-secondary">{item.description}</p>
                </div>
                <span className={`h-4 w-4 shrink-0 rounded-full border-2 ${
                  selected ? "border-tradex-electric bg-tradex-electric" : "border-tradex-muted"
                }`} />
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-2xl border border-tradex-border bg-tradex-elevated p-4">
          <p className="text-sm font-bold text-white">Payout Account Verification</p>
          <p className="mt-2 text-xs leading-5 text-tradex-secondary">
            {method === "bank"
              ? "Bank account linking and ownership verification will be available through a secure account verification flow."
              : "UPI ID linking and ownership verification will be available through a secure verification flow."}
          </p>
          <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1.5 text-[10px] font-bold text-amber-300">
            <Clock3 size={13} />
            Verification Pending
          </span>
        </div>
      </section>

      <section className="rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.04] p-4 sm:rounded-3xl sm:p-5">
        <div className="flex items-center gap-2 text-emerald-300">
          <ShieldCheck size={20} />
          <h3 className="font-extrabold text-white">Secure Withdrawal Processing</h3>
        </div>
        <div className="mt-4 space-y-3 text-xs leading-5 text-tradex-secondary">
          <p>1. Account and payout ownership verification will be required.</p>
          <p>2. The secure backend must validate the available balance.</p>
          <p>3. Withdrawal requests must be recorded with a unique transaction reference.</p>
          <p>4. Payout status must only update after verified processing.</p>
        </div>
      </section>

      <button
        type="button"
        disabled
        className="flex h-14 w-full cursor-not-allowed items-center justify-center gap-2 rounded-2xl border border-tradex-border bg-tradex-elevated px-4 text-sm font-extrabold text-tradex-muted"
      >
        <LockKeyhole size={17} />
        Withdrawal Service Coming Soon
      </button>

      <p className="text-center text-xs leading-5 text-tradex-muted">
        Withdrawal requests are not active until secure backend and payout provider integration are completed.
      </p>
    </div>
  );
}
