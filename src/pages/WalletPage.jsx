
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
  ArrowUpRight,
  ReceiptText,
  CircleHelp,
  RefreshCw,
  IndianRupee,
  CheckCircle2,
  AlertCircle,
  Landmark,
  ChevronRight,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import StatCard from "../components/StatCard.jsx";
import GlassButton from "../components/GlassButton.jsx";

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
    description: "Deposit in Indian Rupees",
  },
  {
    code: "USD",
    name: "US Dollar",
    symbol: "$",
    icon: CircleDollarSign,
    description: "Deposit directly in US Dollars",
  },
];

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
  }, [depositCurrency, depositAmount, validDepositAmount, parsedDepositAmount]);

  const validWithdrawAmount =
    withdrawAmount.trim() !== "" &&
    Number.isFinite(Number(withdrawAmount)) &&
    Number(withdrawAmount) > 0;

  return (
    <div className="space-y-7 pb-6">
      <SectionHeading
        eyebrow="Multi-currency funds center"
        title="My Wallet"
        description="Deposit using INR or USD. Your main SPL TradeX Pro wallet balance is maintained in USD."
      />

      {/* Main USD wallet */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-blue-200/70 bg-gradient-to-br from-white via-blue-50 to-indigo-50 p-5 shadow-lg shadow-blue-100/50 sm:p-7"
      >
        <div className="pointer-events-none absolute -right-12 -top-16 h-52 w-52 rounded-full bg-blue-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-44 w-44 rounded-full bg-emerald-200/20 blur-3xl" />

        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-600">
              <Wallet size={19} className="text-blue-600" />
              Main USD Wallet
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-[10px] font-bold text-amber-700">
              <Clock3 size={13} />
              Backend connection pending
            </span>
          </div>

          <p className="mt-6 text-xs font-semibold text-slate-500">
            Available Balance
          </p>

          <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            USD — Not connected
          </h2>

          <p className="mt-2 text-xs text-slate-500">
            Your verified USD balance will appear here after secure wallet integration.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/80 bg-white/75 p-4 backdrop-blur">
              <p className="text-xs font-medium text-slate-500">
                Total Deposits
              </p>
              <p className="mt-2 text-sm font-extrabold text-slate-800">
                Not available
              </p>
            </div>

            <div className="rounded-2xl border border-white/80 bg-white/75 p-4 backdrop-blur">
              <p className="text-xs font-medium text-slate-500">
                Total Withdrawals
              </p>
              <p className="mt-2 text-sm font-extrabold text-slate-800">
                Not available
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Wallet statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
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

      {/* Deposit center */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="border-b border-slate-100 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <ArrowDownToLine size={22} />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                Deposit Funds
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Choose your deposit currency.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          {/* Currency selection */}
          <div>
            <label className="mb-3 block text-sm font-bold text-slate-800">
              Select Deposit Currency
            </label>

            <div className="grid grid-cols-2 gap-3">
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
                    className={`rounded-2xl border p-4 text-left transition ${
                      selected
                        ? "border-blue-400 bg-blue-50 shadow-md shadow-blue-100"
                        : "border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        selected
                          ? "bg-blue-600 text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}>
                        <Icon size={21} />
                      </div>

                      {selected && (
                        <CheckCircle2 size={18} className="text-blue-600" />
                      )}
                    </div>

                    <p className="mt-3 text-sm font-extrabold text-slate-900">
                      {currency.code}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {currency.name}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Amount input */}
          <div>
            <label
              htmlFor="deposit-amount"
              className="mb-2 block text-sm font-bold text-slate-800"
            >
              Deposit Amount ({selectedCurrency?.code})
            </label>

            <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 transition focus-within:border-blue-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
              <span className="text-lg font-bold text-slate-500">
                {selectedCurrency?.symbol}
              </span>

              <input
                id="deposit-amount"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                value={depositAmount}
                onChange={(event) => setDepositAmount(event.target.value)}
                placeholder="Enter amount"
                className="h-14 w-full bg-transparent px-3 text-lg font-bold text-slate-900 outline-none"
              />
            </div>

            <p className="mt-2 text-xs text-slate-400">
              Enter the amount you want to deposit.
            </p>
          </div>

          {/* Conversion preview */}
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/80 to-white p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <RefreshCw size={17} className="text-blue-600" />
              <h3 className="text-sm font-extrabold text-slate-900">
                USD Conversion Preview
              </h3>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-slate-500">Deposit amount</span>
                <span className="font-bold text-slate-800">
                  {validDepositAmount ? formattedDepositAmount : "—"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-slate-500">Exchange rate</span>
                <span className="font-bold text-amber-700">
                  Awaiting live rate
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-slate-500">Conversion fee</span>
                <span className="font-bold text-slate-700">
                  Not calculated
                </span>
              </div>

              <div className="border-t border-blue-100 pt-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-bold text-slate-700">
                    Final USD credit
                  </span>
                  <span className="text-lg font-black text-blue-700">
                    Not available
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs leading-5 text-slate-500">
              {depositCurrency === "INR"
                ? "INR will be converted into USD using the verified provider rate after payment and conversion details are confirmed."
                : "USD deposits will be credited to your USD wallet only after verified payment confirmation."}
            </p>
          </div>

          {/* Payment methods */}
          <div className="rounded-2xl border border-slate-200 p-4">
            <div className="flex items-center gap-2">
              <CreditCard size={18} className="text-blue-600" />
              <h3 className="text-sm font-extrabold text-slate-800">
                Payment Method
              </h3>
            </div>

            <div className="mt-3 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
              {depositCurrency === "INR" ? (
                <Landmark size={20} className="text-slate-600" />
              ) : (
                <Globe2 size={20} className="text-slate-600" />
              )}

              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-slate-800">
                  {depositCurrency === "INR"
                    ? "Authorized INR payment provider"
                    : "Authorized USD payment provider"}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Provider integration not connected
                </p>
              </div>

              <span className="rounded-full bg-amber-50 px-2 py-1 text-[10px] font-bold text-amber-700">
                Pending
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled
            className="flex h-14 w-full cursor-not-allowed items-center justify-center gap-2 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-500/60 to-indigo-500/60 px-5 text-sm font-extrabold text-white opacity-70 shadow-lg shadow-blue-100"
          >
            <LockKeyhole size={17} />
            Deposit Service Coming Soon
          </button>

          <p className="text-center text-xs text-slate-400">
            Deposit activation requires verified payment provider integration.
          </p>
        </div>
      </motion.section>

      {/* Withdraw section */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <ArrowUpFromLine size={22} />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Withdraw Funds
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Withdraw from your USD wallet.
            </p>
          </div>
        </div>

        <div className="mt-5">
          <label
            htmlFor="withdraw-amount"
            className="mb-2 block text-sm font-bold text-slate-800"
          >
            Withdrawal Amount (USD)
          </label>

          <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4">
            <span className="font-bold text-slate-500">$</span>
            <input
              id="withdraw-amount"
              type="number"
              min="0"
              step="0.01"
              inputMode="decimal"
              value={withdrawAmount}
              onChange={(event) => setWithdrawAmount(event.target.value)}
              placeholder="Enter USD amount"
              className="h-12 w-full bg-transparent px-3 text-sm font-bold text-slate-900 outline-none"
            />
          </div>

          {withdrawAmount && !validWithdrawAmount && (
            <p className="mt-2 text-xs text-red-600">
              Please enter a valid amount greater than zero.
            </p>
          )}
        </div>

        <div className="mt-4 rounded-2xl bg-emerald-50/70 p-4">
          <div className="flex items-center gap-2 text-emerald-800">
            <ShieldCheck size={17} />
            <p className="text-sm font-bold">Secure withdrawal processing</p>
          </div>
          <p className="mt-2 text-xs leading-5 text-emerald-800/80">
            Withdrawals will be available after account verification,
            payment-provider approval and secure backend integration.
          </p>
        </div>

        <button
          type="button"
          disabled
          className="mt-5 flex h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-500/60 text-sm font-bold text-white opacity-70"
        >
          <LockKeyhole size={16} />
          Withdrawal Service Coming Soon
        </button>
      </section>

      {/* Transaction history */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Transaction History
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Review your deposits and withdrawals.
            </p>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <ReceiptText size={21} />
          </div>
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
          {walletTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                  : "bg-slate-100 text-slate-600 hover:bg-blue-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-10 text-center">
          <History size={30} className="mx-auto text-slate-300" />

          <h3 className="mt-3 font-bold text-slate-800">
            No transaction records
          </h3>

          <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-slate-500">
            Verified {activeTab === "deposits"
              ? "deposit"
              : activeTab === "withdrawals"
                ? "withdrawal"
                : "wallet"} records will appear here after backend integration.
          </p>
        </div>
      </section>

      {/* Security */}
      <section className="rounded-3xl border border-emerald-100 bg-emerald-50/70 p-5">
        <div className="flex items-center gap-3">
          <ShieldCheck size={22} className="text-emerald-700" />
          <h3 className="font-extrabold text-emerald-900">
            Multi-Currency Wallet Security
          </h3>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-6 text-emerald-900/80">
          <div className="flex items-start gap-2">
            <CheckCircle2 size={17} className="mt-1 shrink-0" />
            <p>All final wallet credits must be verified on the secure backend.</p>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 size={17} className="mt-1 shrink-0" />
            <p>INR-to-USD rate, fees and conversion records must be stored for every deposit.</p>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 size={17} className="mt-1 shrink-0" />
            <p>Payment verification and duplicate transaction protection are required.</p>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 size={17} className="mt-1 shrink-0" />
            <p>Payment secrets must never be exposed in frontend code.</p>
          </div>
        </div>
      </section>

      {/* Support */}
      <section className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4">
        <CircleHelp size={21} className="shrink-0 text-blue-600" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-slate-800">
            Need wallet assistance?
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Support center integration will be added later.
          </p>
        </div>
        <ChevronRight size={18} className="text-slate-400" />
      </section>

      <p className="text-center text-xs text-slate-400">
        SPL TradeX Pro · USD base wallet · INR/USD deposit architecture.
      </p>
    </div>
  );
}
