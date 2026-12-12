
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Wallet,
  ArrowDownToLine,
  ArrowUpFromLine,
  ShieldCheck,
  Clock3,
  CreditCard,
  CircleDollarSign,
  History,
  Globe2,
  LockKeyhole,
  ReceiptText,
  CircleHelp,
  RefreshCw,
  IndianRupee,
  CheckCircle2,
  Landmark,
  ChevronRight,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import StatCard from "../components/StatCard.jsx";

const walletTabs = [
  { id: "all", label: "All Activity" },
  { id: "deposits", label: "Deposits" },
  { id: "withdrawals", label: "Withdrawals" },
];

const currencies = [
  {
    code: "INR",
    name: "Indian Rupee",
    symbol: "₹",
    icon: IndianRupee,
  },
  {
    code: "USD",
    name: "US Dollar",
    symbol: "$",
    icon: CircleDollarSign,
  },
];

const panel =
  "min-w-0 overflow-hidden rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

const field =
  "h-14 w-full min-w-0 bg-transparent px-3 text-base font-bold text-white outline-none placeholder:text-tradex-muted";

export default function WalletPage() {
  const [depositCurrency, setDepositCurrency] = useState("INR");
  const [depositAmount, setDepositAmount] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [withdrawAmount, setWithdrawAmount] = useState("");

  const selectedCurrency = currencies.find(
    (currency) => currency.code === depositCurrency
  );

  const parsedDepositAmount = Number(depositAmount);

  const validDepositAmount =
    depositAmount.trim() !== "" &&
    Number.isFinite(parsedDepositAmount) &&
    parsedDepositAmount > 0;

  const formattedDepositAmount = useMemo(() => {
    if (!validDepositAmount) return "—";

    return new Intl.NumberFormat(
      depositCurrency === "INR" ? "en-IN" : "en-US",
      {
        style: "currency",
        currency: depositCurrency,
        maximumFractionDigits: 2,
      }
    ).format(parsedDepositAmount);
  }, [
    depositCurrency,
    depositAmount,
    validDepositAmount,
    parsedDepositAmount,
  ]);

  const validWithdrawAmount =
    withdrawAmount.trim() !== "" &&
    Number.isFinite(Number(withdrawAmount)) &&
    Number(withdrawAmount) > 0;

  return (
    <div className="min-w-0 space-y-6 pb-8 sm:space-y-8">
      <SectionHeading
        eyebrow="Multi-currency funds center"
        title="My Wallet"
        description="Manage your INR and USD deposit preferences and review wallet activity."
      />

      {/* Main Wallet */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="relative min-w-0 overflow-hidden rounded-3xl border border-tradex-electric/30 bg-gradient-to-br from-[#0B2850] via-[#071A35] to-[#061226] p-5 shadow-blue-glow sm:p-7"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-tradex-blue/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-44 w-44 rounded-full bg-tradex-green/10 blur-3xl" />

        <div className="relative min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2 text-sm font-bold text-white">
              <Wallet size={20} className="shrink-0 text-tradex-electric" />
              Main USD Wallet
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-tradex-warning/30 bg-tradex-warning/10 px-3 py-1.5 text-[10px] font-bold text-tradex-warning">
              <Clock3 size={13} />
              Backend pending
            </span>
          </div>

          <p className="mt-7 text-xs font-semibold text-tradex-secondary">
            Available Balance
          </p>

          <h2 className="mt-2 break-words text-3xl font-black tracking-tight text-white sm:text-4xl">
            USD — Not connected
          </h2>

          <p className="mt-2 text-xs leading-5 text-tradex-secondary">
            Your verified USD balance will appear after secure wallet integration.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3">
            <div className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur sm:p-4">
              <p className="text-xs text-tradex-secondary">
                Total Deposits
              </p>
              <p className="mt-2 break-words text-sm font-extrabold text-white">
                Not available
              </p>
            </div>

            <div className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur sm:p-4">
              <p className="text-xs text-tradex-secondary">
                Total Withdrawals
              </p>
              <p className="mt-2 break-words text-sm font-extrabold text-white">
                Not available
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Wallet Statistics */}
      <section className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 sm:gap-4">
        <StatCard
          title="Available USD"
          value="Not connected"
          description="Verified wallet balance"
          icon={CircleDollarSign}
        />
        <StatCard
          title="Deposit History"
          value="Not available"
          description="Payment records pending"
          icon={ArrowDownToLine}
        />
        <StatCard
          title="Withdrawal History"
          value="Not available"
          description="Payout records pending"
          icon={ArrowUpFromLine}
        />
      </section>

      {/* Deposit Center */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={panel}
      >
        <div className="border-b border-tradex-border/70 p-5 sm:p-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
              <ArrowDownToLine size={22} />
            </div>
            <div className="min-w-0">
              <h2 className="text-lg font-extrabold text-white">
                Deposit Funds
              </h2>
              <p className="mt-1 text-xs text-tradex-secondary">
                Choose your preferred deposit currency.
              </p>
            </div>
          </div>
        </div>

        <div className="min-w-0 space-y-6 p-4 sm:p-6">
          {/* Currency Selection */}
          <div>
            <label className="mb-3 block text-sm font-bold text-white">
              Select Deposit Currency
            </label>

            <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
              {currencies.map((currency) => {
                const Icon = currency.icon;
                const selected = depositCurrency === currency.code;

                return (
                  <button
                    key={currency.code}
                    type="button"
                    onClick={() => {
                      setDepositCurrency(currency.code);
                      setDepositAmount("");
                    }}
                    aria-pressed={selected}
                    className={`min-w-0 rounded-2xl border p-4 text-left transition-all duration-200 ${
                      selected
                        ? "border-tradex-electric bg-tradex-blue/15 shadow-blue-glow"
                        : "border-tradex-border bg-tradex-elevated hover:border-tradex-electric/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                          selected
                            ? "bg-tradex-blue text-white"
                            : "bg-tradex-card text-tradex-secondary"
                        }`}
                      >
                        <Icon size={21} />
                      </div>

                      {selected && (
                        <CheckCircle2
                          size={19}
                          className="text-tradex-green"
                        />
                      )}
                    </div>

                    <p className="mt-3 text-sm font-extrabold text-white">
                      {currency.code}
                    </p>
                    <p className="mt-1 text-xs text-tradex-secondary">
                      {currency.name}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Amount Input */}
          <div className="min-w-0">
            <label
              htmlFor="deposit-amount"
              className="mb-2 block text-sm font-bold text-white"
            >
              Deposit Amount ({selectedCurrency?.code})
            </label>

            <div className="flex min-w-0 items-center rounded-2xl border border-tradex-border bg-tradex-elevated px-4 transition focus-within:border-tradex-electric focus-within:ring-2 focus-within:ring-tradex-blue/20">
              <span className="shrink-0 text-lg font-bold text-tradex-electric">
                {selectedCurrency?.symbol}
              </span>

              <input
                id="deposit-amount"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                value={depositAmount}
                onChange={(event) =>
                  setDepositAmount(event.target.value)
                }
                placeholder="Enter amount"
                className={field}
              />
            </div>

            <p className="mt-2 text-xs text-tradex-muted">
              Enter the amount you want to deposit.
            </p>
          </div>

          {/* Conversion Preview */}
          <div className="min-w-0 rounded-2xl border border-tradex-electric/20 bg-tradex-blue/5 p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <RefreshCw size={17} className="text-tradex-electric" />
              <h3 className="text-sm font-extrabold text-white">
                USD Conversion Preview
              </h3>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="text-tradex-secondary">
                  Deposit amount
                </span>
                <span className="break-all font-bold text-white">
                  {validDepositAmount ? formattedDepositAmount : "—"}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="text-tradex-secondary">
                  Exchange rate
                </span>
                <span className="font-bold text-tradex-warning">
                  Awaiting live rate
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="text-tradex-secondary">
                  Conversion fee
                </span>
                <span className="font-bold text-white">
                  Not calculated
                </span>
              </div>

              <div className="border-t border-tradex-border pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-white">
                    Final USD credit
                  </span>
                  <span className="text-lg font-black text-tradex-electric">
                    Not available
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs leading-5 text-tradex-secondary">
              {depositCurrency === "INR"
                ? "INR will be converted into USD using a verified provider rate after payment confirmation."
                : "USD deposits will be credited only after verified payment confirmation."}
            </p>
          </div>

          {/* Payment Provider */}
          <div className="rounded-2xl border border-tradex-border bg-tradex-elevated p-4">
            <div className="flex items-center gap-2">
              <CreditCard size={18} className="text-tradex-electric" />
              <h3 className="text-sm font-extrabold text-white">
                Payment Method
              </h3>
            </div>

            <div className="mt-4 flex min-w-0 items-center gap-3 rounded-xl border border-tradex-border bg-tradex-card p-3">
              {depositCurrency === "INR" ? (
                <Landmark
                  size={21}
                  className="shrink-0 text-tradex-electric"
                />
              ) : (
                <Globe2
                  size={21}
                  className="shrink-0 text-tradex-electric"
                />
              )}

              <div className="min-w-0 flex-1">
                <p className="break-words text-sm font-bold text-white">
                  {depositCurrency === "INR"
                    ? "Authorized INR payment provider"
                    : "Authorized USD payment provider"}
                </p>
                <p className="mt-1 text-xs text-tradex-secondary">
                  Provider integration not connected
                </p>
              </div>

              <span className="shrink-0 rounded-full border border-tradex-warning/20 bg-tradex-warning/10 px-2 py-1 text-[10px] font-bold text-tradex-warning">
                Pending
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled
            className="flex h-14 w-full cursor-not-allowed items-center justify-center gap-2 rounded-2xl border border-tradex-border bg-tradex-elevated px-4 text-sm font-extrabold text-tradex-muted opacity-80"
          >
            <LockKeyhole size={17} />
            Deposit Service Coming Soon
          </button>

          <p className="text-center text-xs leading-5 text-tradex-muted">
            Deposit activation requires verified payment provider integration.
          </p>
        </div>
      </motion.section>

      {/* Withdraw Funds */}
      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-tradex-green/20 bg-tradex-green/10 text-tradex-green">
            <ArrowUpFromLine size={22} />
          </div>
          <div className="min-w-0">
            <h2 className="text-lg font-extrabold text-white">
              Withdraw Funds
            </h2>
            <p className="mt-1 text-xs text-tradex-secondary">
              Withdraw from your USD wallet.
            </p>
          </div>
        </div>

        <div className="mt-5 min-w-0">
          <label
            htmlFor="withdraw-amount"
            className="mb-2 block text-sm font-bold text-white"
          >
            Withdrawal Amount (USD)
          </label>

          <div className="flex min-w-0 items-center rounded-2xl border border-tradex-border bg-tradex-elevated px-4 focus-within:border-tradex-electric">
            <span className="font-bold text-tradex-electric">$</span>
            <input
              id="withdraw-amount"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={withdrawAmount}
              onChange={(event) =>
                setWithdrawAmount(event.target.value)
              }
              placeholder="Enter USD amount"
              className={field}
            />
          </div>

          {withdrawAmount && !validWithdrawAmount && (
            <p className="mt-2 text-xs text-tradex-danger">
              Please enter a valid amount greater than zero.
            </p>
          )}
        </div>

        <div className="mt-5 rounded-2xl border border-tradex-green/20 bg-tradex-green/5 p-4">
          <div className="flex items-center gap-2 text-tradex-green">
            <ShieldCheck size={17} />
            <p className="text-sm font-bold">
              Secure withdrawal processing
            </p>
          </div>
          <p className="mt-2 text-xs leading-5 text-tradex-secondary">
            Withdrawals will be available after account verification,
            payment-provider approval and secure backend integration.
          </p>
        </div>

        <button
          type="button"
          disabled
          className="mt-5 flex h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-2xl border border-tradex-border bg-tradex-elevated text-sm font-bold text-tradex-muted"
        >
          <LockKeyhole size={16} />
          Withdrawal Service Coming Soon
        </button>
      </section>

      {/* Transaction History */}
      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-lg font-extrabold text-white">
              Transaction History
            </h2>
            <p className="mt-1 text-xs text-tradex-secondary">
              Review your deposits and withdrawals.
            </p>
          </div>

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
            <ReceiptText size={21} />
          </div>
        </div>

        <div className="mt-5 flex min-w-0 gap-2 overflow-x-auto pb-2">
          {walletTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              aria-pressed={activeTab === tab.id}
              className={`shrink-0 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
                activeTab === tab.id
                  ? "border-tradex-electric bg-tradex-blue text-white"
                  : "border-tradex-border bg-tradex-elevated text-tradex-secondary hover:border-tradex-electric/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-dashed border-tradex-border bg-tradex-elevated/60 px-4 py-10 text-center">
          <History
            size={30}
            className="mx-auto text-tradex-muted"
          />

          <h3 className="mt-3 font-bold text-white">
            No transaction records
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-tradex-secondary">
            Verified{" "}
            {activeTab === "deposits"
              ? "deposit"
              : activeTab === "withdrawals"
                ? "withdrawal"
                : "wallet"}{" "}
            records will appear here after backend integration.
          </p>
        </div>
      </section>

      {/* Security */}
      <section className="rounded-2xl border border-tradex-green/20 bg-tradex-green/5 p-4 sm:rounded-3xl sm:p-5">
        <div className="flex items-center gap-3">
          <ShieldCheck
            size={22}
            className="shrink-0 text-tradex-green"
          />
          <h3 className="font-extrabold text-white">
            Multi-Currency Wallet Security
          </h3>
        </div>

        <div className="mt-4 space-y-3 text-xs leading-6 text-tradex-secondary sm:text-sm">
          {[
            "All final wallet credits must be verified on the secure backend.",
            "INR-to-USD rates, fees and conversion records must be stored for every deposit.",
            "Payment verification and duplicate transaction protection are required.",
            "Payment secrets must never be exposed in frontend code.",
          ].map((item) => (
            <div key={item} className="flex items-start gap-2">
              <CheckCircle2
                size={17}
                className="mt-1 shrink-0 text-tradex-green"
              />
              <p className="min-w-0">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Support */}
      <section className="flex min-w-0 items-center gap-3 rounded-2xl border border-tradex-border bg-tradex-card p-4">
        <CircleHelp
          size={21}
          className="shrink-0 text-tradex-electric"
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-white">
            Need wallet assistance?
          </p>
          <p className="mt-1 text-xs text-tradex-secondary">
            Support center integration will be added later.
          </p>
        </div>
        <ChevronRight
          size={18}
          className="shrink-0 text-tradex-muted"
        />
      </section>

      <p className="text-center text-[10px] leading-5 text-tradex-muted">
        SPL TradeX Pro · USD base wallet · INR/USD deposit architecture
      </p>
    </div>
  );
}
