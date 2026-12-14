
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Bell,
  BellRing,
  CheckCircle2,
  Clock,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  X,
  TrendingUp,
} from "lucide-react";

import { supabase } from "../lib/supabase.js";
import { useAuth } from "../context/AuthContext.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

const ASSETS = [
  { symbol: "BTC", name: "Bitcoin" },
  { symbol: "ETH", name: "Ethereum" },
  { symbol: "SOL", name: "Solana" },
];

const ALERT_FIELDS =
  "id, symbol, condition, target_price, status, triggered_at, triggered_price, created_at";

const panel =
  "rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-card)] shadow-[var(--tx-shadow-card)]";

function formatPrice(value) {
  if (
    value === null ||
    value === undefined ||
    !Number.isFinite(Number(value))
  ) {
    return "--";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: Number(value) < 1 ? 6 : 2,
  }).format(Number(value));
}

function formatDate(value) {
  if (!value) return "--";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "--";

  return date.toLocaleString();
}

function mapAlert(row) {
  return {
    id: row.id,
    symbol: row.symbol,
    condition: row.condition,
    targetPrice: Number(row.target_price),
    status: row.status,
    createdAt: row.created_at,
    triggeredAt: row.triggered_at,
    triggeredPrice:
      row.triggered_price === null
        ? null
        : Number(row.triggered_price),
  };
}

function StatusBadge({ status }) {
  const triggered = status === "triggered";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold ${
        triggered
          ? "border-[var(--tx-success)]/25 bg-[var(--tx-success)]/10 text-[var(--tx-success)]"
          : "border-[var(--tx-blue)]/25 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]"
      }`}
    >
      {triggered ? <CheckCircle2 size={12} /> : <Clock size={12} />}
      {triggered ? "Triggered" : "Active"}
    </span>
  );
}

function SummaryCard({ icon: Icon, title, value, accent }) {
  return (
    <div className={`${panel} p-4 sm:p-5`}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[var(--tx-secondary)]">
            {title}
          </p>
          <p className="mt-2 text-3xl font-black text-[var(--tx-text)]">
            {value}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${accent}`}
        >
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

export default function PriceAlertsPage() {
  const { user } = useAuth();

  const [alerts, setAlerts] = useState([]);
  const [prices, setPrices] = useState({});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  const [symbol, setSymbol] = useState("BTC");
  const [condition, setCondition] = useState("above");
  const [targetPrice, setTargetPrice] = useState("");

  const triggeringIds = useRef(new Set());

  const loadAlerts = useCallback(async () => {
    if (!user?.id) {
      setAlerts([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const { data, error: requestError } = await supabase
        .from("price_alerts")
        .select(ALERT_FIELDS)
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (requestError) throw requestError;

      setAlerts((data || []).map(mapAlert));
    } catch (requestError) {
      console.error("Price alerts loading error:", requestError);

      setError(
        requestError.message ||
          "Unable to load your price alerts."
      );
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  const fetchPrices = useCallback(async (manual = false) => {
    if (manual) setRefreshing(true);

    try {
      const { data, error: requestError } =
        await supabase.functions.invoke("crypto-market-data", {
          method: "GET",
        });

      if (requestError) throw requestError;

      if (!data?.success || !Array.isArray(data.data)) {
        throw new Error("Invalid market data response.");
      }

      const nextPrices = {};

      for (const coin of data.data) {
        const coinSymbol = String(
          coin.symbol || ""
        ).toUpperCase();

        if (
          ASSETS.some((asset) => asset.symbol === coinSymbol) &&
          typeof coin.current_price === "number" &&
          Number.isFinite(coin.current_price)
        ) {
          nextPrices[coinSymbol] = coin.current_price;
        }
      }

      if (
        typeof nextPrices.BTC !== "number" ||
        typeof nextPrices.ETH !== "number" ||
        typeof nextPrices.SOL !== "number"
      ) {
        throw new Error("Some cryptocurrency prices are missing.");
      }

      setPrices(nextPrices);
      setLastUpdated(
        data.fetched_at || new Date().toISOString()
      );
      setError("");
    } catch (requestError) {
      console.error("Price market data error:", requestError);

      setError(
        "Live market data unavailable. Please refresh and try again."
      );
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadAlerts();
  }, [loadAlerts]);

  useEffect(() => {
    if (!user?.id) return undefined;

    fetchPrices();

    const intervalId = window.setInterval(() => {
      fetchPrices();
    }, 60000);

    return () => window.clearInterval(intervalId);
  }, [user?.id, fetchPrices]);

  // Check active alerts against verified market prices.
  useEffect(() => {
    if (!user?.id || Object.keys(prices).length === 0) {
      return undefined;
    }

    let cancelled = false;

    const checkAlerts = async () => {
      const matchingAlerts = alerts.filter((alert) => {
        if (alert.status !== "active") return false;
        if (triggeringIds.current.has(alert.id)) return false;

        const livePrice = prices[alert.symbol];

        if (typeof livePrice !== "number") return false;

        return alert.condition === "above"
          ? livePrice >= alert.targetPrice
          : livePrice <= alert.targetPrice;
      });

      for (const alert of matchingAlerts) {
        if (cancelled) return;

        triggeringIds.current.add(alert.id);

        const livePrice = prices[alert.symbol];

        try {
          const { data, error: updateError } = await supabase
            .from("price_alerts")
            .update({
              status: "triggered",
              triggered_at: new Date().toISOString(),
              triggered_price: livePrice,
            })
            .eq("id", alert.id)
            .eq("user_id", user.id)
            .eq("status", "active")
            .select(ALERT_FIELDS)
            .maybeSingle();

          if (updateError) throw updateError;

          if (data && !cancelled) {
            setAlerts((previous) =>
              previous.map((item) =>
                item.id === alert.id ? mapAlert(data) : item
              )
            );

            setSuccess(
              `${alert.symbol} alert triggered at ${formatPrice(livePrice)}.`
            );
          }
        } catch (updateError) {
          console.error("Alert trigger update failed:", updateError);

          triggeringIds.current.delete(alert.id);
          setError("Could not save the triggered alert.");
        }
      }
    };

    checkAlerts();

    return () => {
      cancelled = true;
    };
  }, [alerts, prices, user?.id]);

  const activeAlerts = useMemo(
    () => alerts.filter((alert) => alert.status === "active"),
    [alerts]
  );

  const triggeredAlerts = useMemo(
    () => alerts.filter((alert) => alert.status === "triggered"),
    [alerts]
  );

  const selectedPrice = prices[symbol];

  const addAlert = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!user?.id) {
      setError("Please sign in before creating a price alert.");
      return;
    }

    const target = Number(targetPrice);

    if (!Number.isFinite(target) || target <= 0) {
      setError("Please enter a valid target price.");
      return;
    }

    if (typeof selectedPrice !== "number") {
      setError("Current market price is not available yet.");
      return;
    }

    if (condition === "above" && target <= selectedPrice) {
      setError(
        "For Price Above, target must be higher than current price."
      );
      return;
    }

    if (condition === "below" && target >= selectedPrice) {
      setError(
        "For Price Below, target must be lower than current price."
      );
      return;
    }

    setCreating(true);

    try {
      const { data, error: insertError } = await supabase
        .from("price_alerts")
        .insert({
          user_id: user.id,
          symbol,
          condition,
          target_price: target,
          status: "active",
        })
        .select(ALERT_FIELDS)
        .single();

      if (insertError) throw insertError;

      setAlerts((previous) => [
        mapAlert(data),
        ...previous,
      ]);

      setTargetPrice("");
      setSuccess(`${symbol} price alert saved successfully.`);
    } catch (insertError) {
      console.error("Price alert creation error:", insertError);

      setError(
        insertError.message ||
          "Could not save your alert. Please try again."
      );
    } finally {
      setCreating(false);
    }
  };

  const deleteAlert = async (id) => {
    if (!user?.id || deletingId) return;

    setDeletingId(id);
    setError("");
    setSuccess("");

    try {
      const { error: deleteError } = await supabase
        .from("price_alerts")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id);

      if (deleteError) throw deleteError;

      triggeringIds.current.delete(id);

      setAlerts((previous) =>
        previous.filter((alert) => alert.id !== id)
      );

      setSuccess("Price alert deleted successfully.");
    } catch (deleteError) {
      console.error("Price alert deletion error:", deleteError);

      setError(
        deleteError.message || "Could not delete this price alert."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const clearTriggered = async () => {
    if (!user?.id || triggeredAlerts.length === 0) return;

    setError("");
    setSuccess("");

    try {
      const { error: deleteError } = await supabase
        .from("price_alerts")
        .delete()
        .eq("user_id", user.id)
        .eq("status", "triggered");

      if (deleteError) throw deleteError;

      setAlerts((previous) =>
        previous.filter((alert) => alert.status !== "triggered")
      );

      setSuccess("Triggered alerts cleared successfully.");
    } catch (deleteError) {
      console.error("Clear triggered alerts error:", deleteError);

      setError(
        deleteError.message || "Could not clear triggered alerts."
      );
    }
  };

  if (!user?.id) {
    return (
      <div className={`${panel} p-8 text-center`}>
        <ShieldCheck
          size={32}
          className="mx-auto text-[var(--tx-blue)]"
        />
        <h2 className="mt-4 text-lg font-bold text-[var(--tx-text)]">
          Sign in required
        </h2>
        <p className="mt-2 text-sm text-[var(--tx-secondary)]">
          Please sign in to manage your personal price alerts.
        </p>
      </div>
    );
  }

  return (
    <div className="relative mx-auto w-full max-w-[1500px] space-y-6 pb-10 sm:space-y-8">
      <div className="pointer-events-none absolute -right-24 top-20 -z-10 h-64 w-64 rounded-full bg-[var(--tx-blue)]/[0.07] blur-[100px]" />

      {/* Heading */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SectionHeading
          eyebrow="Market Intelligence"
          title="Price Alerts"
          description="Set target prices and monitor your favourite crypto assets."
        />

        <button
          type="button"
          onClick={() => fetchPrices(true)}
          disabled={refreshing}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[var(--tx-blue)]/25 bg-[var(--tx-blue)]/10 px-4 py-2 text-sm font-bold text-[var(--tx-blue)] transition hover:bg-[var(--tx-blue)]/15 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh Prices
        </button>
      </header>

      {/* Messages */}
      <AnimatePresence>
        {(error || success) && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            role="status"
            className={`flex items-start justify-between gap-3 rounded-xl border p-3 text-sm ${
              error
                ? "border-[var(--tx-danger)]/25 bg-[var(--tx-danger)]/10 text-[var(--tx-danger)]"
                : "border-[var(--tx-success)]/25 bg-[var(--tx-success)]/10 text-[var(--tx-success)]"
            }`}
          >
            <span className="flex min-w-0 items-start gap-2">
              {error ? (
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
              ) : (
                <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
              )}
              <span className="break-words">{error || success}</span>
            </span>

            <button
              type="button"
              onClick={() => {
                setError("");
                setSuccess("");
              }}
              aria-label="Dismiss message"
              className="shrink-0"
            >
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live Prices */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--tx-blue)]">
              Market Overview
            </p>
            <h2 className="mt-1 text-lg font-bold text-[var(--tx-text)]">
              Live Crypto Prices
            </h2>
          </div>

          <span className="text-[10px] text-[var(--tx-muted)]">
            USD
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {ASSETS.map((asset, index) => {
            const price = prices[asset.symbol];

            return (
              <motion.div
                key={asset.symbol}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                className={`${panel} p-4 sm:p-5`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[var(--tx-secondary)]">
                      {asset.name}
                    </p>
                    <p className="mt-1 text-lg font-black text-[var(--tx-text)]">
                      {asset.symbol}
                    </p>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--tx-blue)]/20 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
                    <Activity size={19} />
                  </div>
                </div>

                <p className="mt-4 break-words text-2xl font-black text-[var(--tx-text)]">
                  {typeof price === "number"
                    ? formatPrice(price)
                    : refreshing
                      ? "Updating..."
                      : "Unavailable"}
                </p>

                <p className="mt-1 text-[10px] text-[var(--tx-muted)]">
                  Current market price · USD
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Alert Summary */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <SummaryCard
          icon={Bell}
          title="Active Alerts"
          value={activeAlerts.length}
          accent="bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]"
        />

        <SummaryCard
          icon={CheckCircle2}
          title="Triggered Alerts"
          value={triggeredAlerts.length}
          accent="bg-[var(--tx-success)]/10 text-[var(--tx-success)]"
        />
      </section>

      {/* Create Alert */}
      <section className={`${panel} overflow-hidden`}>
        <div className="border-b border-[var(--tx-border)] p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
              <Plus size={19} />
            </div>

            <div>
              <h2 className="font-extrabold text-[var(--tx-text)]">
                Create Price Alert
              </h2>
              <p className="mt-1 text-xs text-[var(--tx-secondary)]">
                Choose an asset, condition and target price.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={addAlert} className="space-y-5 p-4 sm:p-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <label className="block">
              <span className="mb-2 block text-xs font-bold text-[var(--tx-secondary)]">
                Select Asset
              </span>

              <select
                value={symbol}
                onChange={(event) => setSymbol(event.target.value)}
                className="min-h-12 w-full rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] px-3 text-sm font-bold text-[var(--tx-text)] outline-none focus:border-[var(--tx-blue)]"
              >
                {ASSETS.map((asset) => (
                  <option key={asset.symbol} value={asset.symbol}>
                    {asset.symbol} · {asset.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-bold text-[var(--tx-secondary)]">
                Alert Condition
              </span>

              <select
                value={condition}
                onChange={(event) => setCondition(event.target.value)}
                className="min-h-12 w-full rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] px-3 text-sm font-bold text-[var(--tx-text)] outline-none focus:border-[var(--tx-blue)]"
              >
                <option value="above">Price Goes Above</option>
                <option value="below">Price Goes Below</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-bold text-[var(--tx-secondary)]">
                Target Price (USD)
              </span>

              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={targetPrice}
                onChange={(event) => setTargetPrice(event.target.value)}
                placeholder="Enter target price"
                className="min-h-12 w-full rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] px-3 text-sm font-bold text-[var(--tx-text)] outline-none placeholder:text-[var(--tx-muted)] focus:border-[var(--tx-blue)]"
                required
              />
            </label>
          </div>

          <div className="flex flex-col gap-4 rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--tx-secondary)]">
                Selected asset current price
              </p>
              <p className="mt-1 text-xl font-black text-[var(--tx-text)]">
                {formatPrice(selectedPrice)}
              </p>
            </div>

            <button
              type="submit"
              disabled={
                loading ||
                creating ||
                typeof selectedPrice !== "number"
              }
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[var(--tx-green)] px-5 py-3 text-sm font-black text-[#04150F] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <BellRing size={17} />
              {creating ? "Saving..." : "Create Alert"}
            </button>
          </div>
        </form>
      </section>

      {/* Alert List */}
      <section className={`${panel} overflow-hidden`}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tx-border)] p-4 sm:p-5">
          <div>
            <h2 className="font-extrabold text-[var(--tx-text)]">
              Your Alerts
            </h2>
            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              Your alerts are stored in your Supabase account.
            </p>
          </div>

          {triggeredAlerts.length > 0 && (
            <button
              type="button"
              onClick={clearTriggered}
              className="rounded-lg border border-[var(--tx-danger)]/25 bg-[var(--tx-danger)]/5 px-3 py-2 text-xs font-bold text-[var(--tx-danger)] transition hover:bg-[var(--tx-danger)]/10"
            >
              Clear Triggered
            </button>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-2 px-4 py-12 text-sm text-[var(--tx-secondary)]">
            <RefreshCw size={17} className="animate-spin" />
            Loading your alerts...
          </div>
        ) : alerts.length === 0 ? (
          <div className="px-4 py-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--tx-blue)]/20 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
              <Bell size={24} />
            </div>

            <p className="mt-4 font-bold text-[var(--tx-text)]">
              No price alerts yet
            </p>
            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              Create your first alert using the form above.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--tx-border)]">
            <AnimatePresence initial={false}>
              {alerts.map((alert) => (
                <motion.article
                  key={alert.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <div
                      className={`rounded-xl p-2.5 ${
                        alert.condition === "above"
                          ? "bg-[var(--tx-success)]/10 text-[var(--tx-success)]"
                          : "bg-[var(--tx-danger)]/10 text-[var(--tx-danger)]"
                      }`}
                    >
                      {alert.condition === "above" ? (
                        <ArrowUp size={19} />
                      ) : (
                        <ArrowDown size={19} />
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-black text-[var(--tx-text)]">
                          {alert.symbol}
                        </p>
                        <StatusBadge status={alert.status} />
                      </div>

                      <p className="mt-1 text-sm text-[var(--tx-secondary)]">
                        Price {alert.condition === "above" ? "above" : "below"}{" "}
                        <span className="font-bold text-[var(--tx-text)]">
                          {formatPrice(alert.targetPrice)}
                        </span>
                      </p>

                      <p className="mt-1 text-[10px] text-[var(--tx-muted)]">
                        Created: {formatDate(alert.createdAt)}
                      </p>

                      {alert.status === "triggered" && (
                        <p className="mt-1 text-[10px] font-bold text-[var(--tx-success)]">
                          Triggered at {formatPrice(alert.triggeredPrice)}
                          {" · "}
                          {formatDate(alert.triggeredAt)}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <div className="sm:text-right">
                      <p className="text-[10px] text-[var(--tx-muted)]">
                        Current price
                      </p>
                      <p className="mt-1 text-sm font-extrabold text-[var(--tx-text)]">
                        {formatPrice(prices[alert.symbol])}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={Boolean(deletingId)}
                      onClick={() => deleteAlert(alert.id)}
                      aria-label={`Delete ${alert.symbol} alert`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--tx-danger)]/20 bg-[var(--tx-danger)]/5 text-[var(--tx-danger)] transition hover:bg-[var(--tx-danger)]/10 disabled:opacity-50"
                    >
                      {deletingId === alert.id ? (
                        <RefreshCw size={17} className="animate-spin" />
                      ) : (
                        <Trash2 size={17} />
                      )}
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>

      {/* Security Information */}
      <section className={`${panel} p-4 sm:p-5`}>
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--tx-success)]/20 bg-[var(--tx-success)]/10 text-[var(--tx-success)]">
            <ShieldCheck size={20} />
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-extrabold text-[var(--tx-text)]">
              Secure Alert Monitoring
            </h3>

            <p className="mt-2 text-xs leading-6 text-[var(--tx-secondary)]">
              Alerts are stored in Supabase with Row Level Security.
              Each signed-in user can access only their own alerts.
              Prices are checked approximately every 60 seconds while
              this page remains open.
            </p>

            <p className="mt-2 text-[10px] text-[var(--tx-muted)]">
              Background monitoring and guaranteed notifications
              require a server-side worker.
            </p>

            <p className="mt-2 text-[10px] text-[var(--tx-blue)]">
              Last price update: {formatDate(lastUpdated)}
            </p>

            <p className="mt-1 text-[10px] font-bold text-[var(--tx-blue)]">
              Market data attribution: CoinGecko
            </p>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-center gap-2 text-[10px] text-[var(--tx-muted)]">
        <TrendingUp size={13} />
        SPL TRADEX PRO · Intelligent Price Monitoring
      </div>
    </div>
  );
}
