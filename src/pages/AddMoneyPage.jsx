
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
  Wallet,
  Info,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading.jsx";

const currencies = [
  {
    code: "INR",
    name: "Indian Rupee",
    symbol: "₹",
    icon: IndianRupee,
    presets: [500, 1000, 2000, 5000],
  },
  {
    code: "USD",
    name: "US Dollar",
    symbol: "$",
    icon: CircleDollarSign,
    presets: [10, 25, 50, 100],
  },
];

const panel =
  "min-w-0 overflow-hidden rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-card)] shadow-[var(--tx-shadow-card)] sm:rounded-3xl";

export default function AddMoneyPage() {
  const [currency, setCurrency] = useState("INR");
  const [amount, setAmount] = useState("");

  const selectedCurrency = currencies.find(
    (item) => item.code === currency
  );

  const numericAmount = Number(amount);

  const validAmount =
    amount.trim() !== "" &&
    Number.isFinite(numericAmount) &&
    numericAmount > 0 &&
    numericAmount <= 10000000;

  const formattedAmount = useMemo(() => {
    if (!validAmount) return "—";

    return new Intl.NumberFormat(
      currency === "INR" ? "en-IN" : "en-US",
      {
        style: "currency",
        currency,
        maximumFractionDigits: 2,
      }
    ).format(numericAmount);
  }, [currency, validAmount, numericAmount]);

  function changeCurrency(nextCurrency) {
    setCurrency(nextCurrency);
    setAmount("");
  }

  function handleAmountChange(value) {
    if (value === "") {
      setAmount("");
      return;
    }

    if (!/^\d*\.?\d{0,2}$/.test(value)) return;

    setAmount(value);
  }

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

      <SectionHeading
        eyebrow="Wallet Funding"
        title="Add Money"
        description="Choose your deposit currency and review the deposit details."
      />

      {/* Secure Deposit Hero */}
      <section className="relative isolate overflow-hidden rounded-[26px] border border-[var(--tx-success)]/20 bg-[var(--tx-card)] p-5 shadow-[var(--tx-shadow-card)] sm:rounded-[30px] sm:p-7">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,var(--tx-success)_0%,transparent_55%)] opacity-[0.12]" />

        <div className="pointer-events-none absolute -right-12 -top-16 -z-10 h-52 w-52 rounded-full border border-[var(--tx-success)]/15" />

        <div className="relative flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--tx-success)]/20 bg-[var(--tx-success)]/10 text-[var(--tx-success)]">
            <ArrowDownToLine size={27} />
          </div>

          <div className="min-w-0">
            <p className="text-lg font-extrabold text-[var(--tx-text)]">
              Secure Deposit Center
            </p>

            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              Manage your wallet funding preferences.
            </p>
          </div>
        </div>

        <div className="relative mt-6 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--tx-warning)]/25 bg-[var(--tx-warning)]/10 px-3 py-2 text-[10px] font-bold text-[var(--tx-warning)]">
            <Clock3 size={14} />
            Payment Provider Pending
          </span>

          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--tx-success)]/20 bg-[var(--tx-success)]/10 px-3 py-2 text-[10px] font-bold text-[var(--tx-success)]">
            <ShieldCheck size={14} />
            Secure Interface
          </span>
        </div>
      </section>

      {/* Currency Selection */}
      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
            <Globe2 size={20} />
          </div>

          <div>
            <h2 className="text-base font-extrabold text-[var(--tx-text)]">
              Select Deposit Currency
            </h2>

            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              Choose your preferred currency.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
          {currencies.map((item) => {
            const Icon = item.icon;
            const selected = currency === item.code;

            return (
              <button
                key={item.code}
                type="button"
                onClick={() => changeCurrency(item.code)}
                aria-pressed={selected}
                className={`rounded-2xl border p-4 text-left transition duration-200 active:scale-[0.98] ${
                  selected
                    ? "border-[var(--tx-blue)] bg-[var(--tx-blue)]/[0.09] shadow-[0_0_22px_rgba(40,120,240,0.08)]"
                    : "border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] hover:border-[var(--tx-blue)]/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      selected
                        ? "bg-[var(--tx-blue)] text-white"
                        : "bg-[var(--tx-card)] text-[var(--tx-secondary)]"
                    }`}
                  >
                    <Icon size={23} />
                  </div>

                  {selected && (
                    <CheckCircle2
                      size={20}
                      className="text-[var(--tx-success)]"
                    />
                  )}
                </div>

                <p className="mt-4 text-base font-extrabold text-[var(--tx-text)]">
                  {item.code}
                </p>

                <p className="mt-1 text-xs text-[var(--tx-secondary)]">
                  {item.name}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Amount Input */}
      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
            <Wallet size={20} />
          </div>

          <div>
            <h2 className="text-base font-extrabold text-[var(--tx-text)]">
              Deposit Amount
            </h2>

            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              Enter the amount you want to deposit.
            </p>
          </div>
        </div>

        <label
          htmlFor="deposit-amount"
          className="mb-2 mt-6 block text-sm font-bold text-[var(--tx-text)]"
        >
          Amount ({currency})
        </label>

        <div className="flex items-center rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] px-4 transition focus-within:border-[var(--tx-blue)] focus-within:ring-2 focus-within:ring-[var(--tx-blue)]/10">
          <span className="text-xl font-bold text-[var(--tx-blue)]">
            {selectedCurrency.symbol}
          </span>

          <input
            id="deposit-amount"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={amount}
            onChange={(event) => handleAmountChange(event.target.value)}
            placeholder="0.00"
            aria-describedby="deposit-amount-help"
            className="h-16 w-full min-w-0 bg-transparent px-3 text-xl font-bold text-[var(--tx-text)] outline-none placeholder:text-[var(--tx-muted)]"
          />

          {amount && (
            <button
              type="button"
              onClick={() => setAmount("")}
              aria-label="Clear amount"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--tx-muted)] hover:bg-[var(--tx-border)]"
            >
              <X size={17} />
            </button>
          )}
        </div>

        <p
          id="deposit-amount-help"
          className="mt-3 flex items-start gap-2 text-[11px] leading-5 text-[var(--tx-muted)]"
        >
          <Info size={14} className="mt-0.5 shrink-0" />
          Enter a positive amount. Actual deposit limits will depend on the
          verified payment provider.
        </p>

        {amount && !validAmount && (
          <p className="mt-3 flex items-center gap-2 text-xs text-[var(--tx-danger)]">
            <AlertCircle size={15} />
            Please enter a valid amount.
          </p>
        )}

        {/* Quick Amounts */}
        <div className="mt-5">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-[var(--tx-muted)]">
            Quick Select
          </p>

          <div className="grid grid-cols-4 gap-2">
            {selectedCurrency.presets.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAmount(String(preset))}
                aria-pressed={amount === String(preset)}
                className={`min-h-10 rounded-xl border px-1 text-xs font-bold transition ${
                  amount === String(preset)
                    ? "border-[var(--tx-blue)] bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]"
                    : "border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] text-[var(--tx-secondary)] hover:border-[var(--tx-blue)]/50"
                }`}
              >
                {selectedCurrency.symbol}
                {preset.toLocaleString(currency === "INR" ? "en-IN" : "en-US")}
              </button>
            ))}
          </div>
        </div>

        {validAmount && (
          <div className="mt-5 rounded-xl border border-[var(--tx-success)]/20 bg-[var(--tx-success)]/[0.06] p-3">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[var(--tx-success)]">
              Amount Preview
            </p>

            <p className="mt-1 text-lg font-extrabold text-[var(--tx-text)]">
              {formattedAmount}
            </p>
          </div>
        )}
      </section>

      {/* Conversion Preview */}
      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
            <RefreshCw size={20} />
          </div>

          <div>
            <h2 className="text-base font-extrabold text-[var(--tx-text)]">
              USD Conversion Preview
            </h2>

            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              Conversion details will be confirmed by the payment provider.
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <div className="flex flex-wrap justify-between gap-2 text-sm">
            <span className="text-[var(--tx-secondary)]">
              Deposit Amount
            </span>

            <span className="font-bold text-[var(--tx-text)]">
              {validAmount ? formattedAmount : "—"}
            </span>
          </div>

          <div className="flex flex-wrap justify-between gap-2 text-sm">
            <span className="text-[var(--tx-secondary)]">
              Exchange Rate
            </span>

            <span className="font-bold text-[var(--tx-warning)]">
              Awaiting Verified Rate
            </span>
          </div>

          <div className="flex flex-wrap justify-between gap-2 text-sm">
            <span className="text-[var(--tx-secondary)]">
              Conversion Fee
            </span>

            <span className="font-bold text-[var(--tx-text)]">
              Not Calculated
            </span>
          </div>

          <div className="flex flex-wrap justify-between gap-2 border-t border-[var(--tx-border)] pt-4">
            <span className="font-bold text-[var(--tx-text)]">
              Final USD Credit
            </span>

            <span className="text-lg font-black text-[var(--tx-blue)]">
              Not Available
            </span>
          </div>
        </div>

        <p className="mt-5 rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] p-3 text-xs leading-5 text-[var(--tx-secondary)]">
          {currency === "INR"
            ? "INR will be converted into USD using a verified provider rate after payment confirmation."
            : "USD deposits will be credited only after verified payment confirmation."}
        </p>
      </section>

      {/* Payment Method */}
      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
            <CreditCard size={20} />
          </div>

          <div>
            <h2 className="text-base font-extrabold text-[var(--tx-text)]">
              Payment Method
            </h2>

            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              Authorized payment service integration.
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] p-4">
          {currency === "INR" ? (
            <Landmark
              size={24}
              className="shrink-0 text-[var(--tx-blue)]"
            />
          ) : (
            <Globe2
              size={24}
              className="shrink-0 text-[var(--tx-blue)]"
            />
          )}

          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-[var(--tx-text)]">
              {currency === "INR"
                ? "Authorized INR Payment Provider"
                : "Authorized USD Payment Provider"}
            </p>

            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              Provider integration not connected.
            </p>
          </div>

          <span className="shrink-0 rounded-full border border-[var(--tx-warning)]/20 bg-[var(--tx-warning)]/10 px-2.5 py-1 text-[10px] font-bold text-[var(--tx-warning)]">
            Pending
          </span>
        </div>

        <button
          type="button"
          disabled
          className="mt-5 flex h-14 w-full cursor-not-allowed items-center justify-center gap-2 rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] px-4 text-sm font-extrabold text-[var(--tx-muted)]"
        >
          <LockKeyhole size={17} />
          Deposit Service Coming Soon
        </button>

        <p className="mt-3 text-center text-xs leading-5 text-[var(--tx-muted)]">
          Deposits will be activated after secure payment provider integration.
        </p>
      </section>

      {/* Security */}
      <section className="rounded-2xl border border-[var(--tx-success)]/20 bg-[var(--tx-success)]/[0.05] p-4 sm:p-5">
        <div className="flex items-center gap-2 text-[var(--tx-success)]">
          <ShieldCheck size={19} />
          <p className="text-sm font-bold">
            Deposit Security
          </p>
        </div>

        <p className="mt-2 text-xs leading-6 text-[var(--tx-secondary)]">
          Never share your payment credentials or OTP. Every wallet credit
          must be verified by the secure backend. Payment confirmation alone
          must not be trusted without provider-side verification.
        </p>
      </section>

      <p className="text-center text-[10px] text-[var(--tx-muted)]">
        SPL TRADEX PRO · Secure Wallet Funding
      </p>
    </div>
  );
}
