
import React, { useMemo, useState } from "react";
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
  CheckCircle2,
  Wallet,
  ShieldAlert,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading.jsx";

const panel =
  "min-w-0 overflow-hidden rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-card)] shadow-[var(--tx-shadow-card)] sm:rounded-3xl";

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

export default function WithdrawalPage() {
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("bank");

  const numericAmount = Number(amount);

  const validAmount =
    amount.trim() !== "" &&
    Number.isFinite(numericAmount) &&
    numericAmount > 0;

  const formattedAmount = useMemo(() => {
    if (!validAmount) return "—";

    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(numericAmount);
  }, [validAmount, numericAmount]);

  return (
    <div className="relative min-w-0 space-y-6 pb-10 sm:space-y-8">
      <div className="pointer-events-none absolute -right-28 top-32 -z-10 h-72 w-72 rounded-full bg-[var(--tx-blue)]/[0.07] blur-[100px]" />

      {/* Back Navigation */}
      <Link
        to="/wallet"
        className="inline-flex items-center gap-2 rounded-xl border border-[var(--tx-border)] bg-[var(--tx-card)] px-4 py-2.5 text-sm font-semibold text-[var(--tx-secondary)] transition hover:border-[var(--tx-blue)] hover:text-[var(--tx-text)]"
      >
        <ArrowLeft size={17} />
        Back to Wallet
      </Link>

      {/* Heading */}
      <SectionHeading
        eyebrow="Wallet Payout Center"
        title="Withdraw Funds"
        description="Manage your withdrawal preferences and payout security."
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden rounded-[26px] border border-[var(--tx-blue)]/20 bg-[var(--tx-card)] p-5 shadow-[var(--tx-shadow-card)] sm:rounded-[30px] sm:p-7">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,var(--tx-blue)_0%,transparent_52%)] opacity-[0.14]" />

        <div className="pointer-events-none absolute -right-12 -top-16 -z-10 h-52 w-52 rounded-full border border-[var(--tx-blue)]/15" />

        <div className="relative flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--tx-blue)]/20 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
            <ArrowUpFromLine size={27} />
          </div>

          <div className="min-w-0">
            <p className="text-lg font-extrabold text-[var(--tx-text)]">
              Secure Withdrawal Center
            </p>

            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              Manage your wallet payout preferences.
            </p>
          </div>
        </div>

        <div className="relative mt-6 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--tx-warning)]/25 bg-[var(--tx-warning)]/10 px-3 py-2 text-[10px] font-bold text-[var(--tx-warning)]">
            <Clock3 size={14} />
            Backend Pending
          </span>

          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--tx-success)]/20 bg-[var(--tx-success)]/10 px-3 py-2 text-[10px] font-bold text-[var(--tx-success)]">
            <ShieldCheck size={14} />
            Security First
          </span>
        </div>
      </section>

      {/* Amount */}
      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
            <CircleDollarSign size={20} />
          </div>

          <div>
            <h2 className="text-base font-extrabold text-[var(--tx-text)]">
              Withdrawal Amount
            </h2>

            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              Enter the amount you want to withdraw.
            </p>
          </div>
        </div>

        <label
          htmlFor="withdraw-amount"
          className="mb-2 mt-6 block text-sm font-bold text-[var(--tx-text)]"
        >
          Amount (USD)
        </label>

        <div className="flex items-center rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] px-4 transition focus-within:border-[var(--tx-blue)] focus-within:ring-2 focus-within:ring-[var(--tx-blue)]/10">
          <span className="text-xl font-bold text-[var(--tx-blue)]">$</span>

          <input
            id="withdraw-amount"
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            placeholder="0.00"
            className="h-16 w-full min-w-0 bg-transparent px-3 text-xl font-bold text-[var(--tx-text)] outline-none placeholder:text-[var(--tx-muted)]"
          />
        </div>

        {amount.trim() !== "" && !validAmount && (
          <p className="mt-2 text-xs text-[var(--tx-danger)]">
            Please enter a valid amount greater than zero.
          </p>
        )}

        {validAmount && (
          <div className="mt-4 rounded-xl border border-[var(--tx-success)]/20 bg-[var(--tx-success)]/[0.06] p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--tx-success)]">
              Amount Preview
            </p>

            <p className="mt-1 text-lg font-extrabold text-[var(--tx-text)]">
              {formattedAmount}
            </p>
          </div>
        )}

        <div className="mt-4 flex items-start gap-2 rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] p-3">
          <Info size={16} className="mt-0.5 shrink-0 text-[var(--tx-blue)]" />

          <p className="text-xs leading-5 text-[var(--tx-secondary)]">
            Your actual available balance, withdrawal limits and applicable
            fees must be verified by the secure backend.
          </p>
        </div>
      </section>

      {/* Payout Method */}
      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
            <Wallet size={20} />
          </div>

          <div>
            <h2 className="text-base font-extrabold text-[var(--tx-text)]">
              Select Payout Method
            </h2>

            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              Choose your preferred withdrawal method.
            </p>
          </div>
        </div>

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
                className={`flex w-full min-w-0 items-center gap-3 rounded-2xl border p-4 text-left transition duration-200 active:scale-[0.99] ${
                  selected
                    ? "border-[var(--tx-blue)] bg-[var(--tx-blue)]/[0.08]"
                    : "border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] hover:border-[var(--tx-blue)]/50"
                }`}
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                    selected
                      ? "bg-[var(--tx-blue)] text-white"
                      : "bg-[var(--tx-card)] text-[var(--tx-secondary)]"
                  }`}
                >
                  <Icon size={22} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-[var(--tx-text)]">
                    {item.title}
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[var(--tx-secondary)]">
                    {item.description}
                  </p>
                </div>

                {selected ? (
                  <CheckCircle2
                    size={20}
                    className="shrink-0 text-[var(--tx-success)]"
                  />
                ) : (
                  <span className="h-5 w-5 shrink-0 rounded-full border border-[var(--tx-muted)]" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Account Verification */}
      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--tx-success)]/10 text-[var(--tx-success)]">
            <ShieldCheck size={20} />
          </div>

          <div>
            <h2 className="text-base font-extrabold text-[var(--tx-text)]">
              Payout Account Verification
            </h2>

            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              Account ownership must be verified.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-bold text-[var(--tx-text)]">
              {method === "bank" ? "Bank Account" : "UPI Account"}
            </p>

            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--tx-warning)]/20 bg-[var(--tx-warning)]/10 px-2.5 py-1.5 text-[10px] font-bold text-[var(--tx-warning)]">
              <Clock3 size={12} />
              Pending
            </span>
          </div>

          <p className="mt-3 text-xs leading-6 text-[var(--tx-secondary)]">
            {method === "bank"
              ? "Bank account linking and ownership verification will be available through a secure verification process."
              : "UPI ID linking and ownership verification will be available through a secure verification process."}
          </p>
        </div>
      </section>

      {/* Processing Steps */}
      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
            <LockKeyhole size={20} />
          </div>

          <div>
            <h2 className="text-base font-extrabold text-[var(--tx-text)]">
              Secure Processing
            </h2>

            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              Required withdrawal checks.
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {[
            "Verify user identity and payout account ownership.",
            "Validate available wallet balance on the server.",
            "Create a unique withdrawal transaction reference.",
            "Record the request and prevent duplicate processing.",
            "Update payout status only after verified processing.",
          ].map((item, index) => (
            <div key={item} className="flex items-start gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] text-xs font-bold text-[var(--tx-blue)]">
                {index + 1}
              </span>

              <p className="pt-1 text-xs leading-5 text-[var(--tx-secondary)]">
                {item}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Security Notice */}
      <section className="rounded-2xl border border-[var(--tx-warning)]/20 bg-[var(--tx-warning)]/[0.06] p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <ShieldAlert
            size={21}
            className="mt-0.5 shrink-0 text-[var(--tx-warning)]"
          />

          <div>
            <h3 className="text-sm font-bold text-[var(--tx-text)]">
              Withdrawal Service Not Active
            </h3>

            <p className="mt-2 text-xs leading-6 text-[var(--tx-secondary)]">
              Withdrawal requests are disabled until secure backend,
              payout verification and authorized payment processing
              are implemented.
            </p>
          </div>
        </div>
      </section>

      {/* Disabled Action */}
      <button
        type="button"
        disabled
        className="flex h-14 w-full cursor-not-allowed items-center justify-center gap-2 rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] px-4 text-sm font-extrabold text-[var(--tx-muted)]"
      >
        <LockKeyhole size={17} />
        Withdrawal Service Coming Soon
      </button>

      <p className="text-center text-[10px] leading-5 text-[var(--tx-muted)]">
        SPL TRADEX PRO · Secure Wallet Payout Interface
      </p>
    </div>
  );
}
