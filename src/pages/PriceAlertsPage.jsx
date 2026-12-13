
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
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
  TrendingUp,
  X,
} from "lucide-react";

import { supabase } from "../lib/supabase.js";
import { useAuth } from "../context/AuthContext.jsx";

const ASSETS = [
  { symbol: "BTC", name: "Bitcoin" },
  { symbol: "ETH", name: "Ethereum" },
  { symbol: "SOL", name: "Solana" },
];

const STORAGE_PREFIX = "spl_tradex_price_alerts_v1";

function formatPrice(value) {
  if (!Number.isFinite(Number(value))) return "--";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: Number(value) < 1 ? 6 : 2,
  }).format(Number(value));
}

function formatDate(value) {
  if (!value) return "--";

  return new Date(value).toLocaleString();
}

function createId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function readSavedAlerts(storageKey) {
  try {
    const saved = localStorage.getItem(storageKey);
    const parsed = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function PriceAlertsPage() {
  const { user } = useAuth();

  const storageKey = `${STORAGE_PREFIX}_${user?.id || "guest"}`;

  const [alerts, setAlerts] = useState(() =>
    readSavedAlerts(storageKey)
  );

  const [prices, setPrices] = useState({});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  const [symbol, setSymbol] = useState("BTC");
  const [condition, setCondition] = useState("above");
  const [targetPrice, setTargetPrice] = useState("");

  useEffect(() => {
    setAlerts(readSavedAlerts(storageKey));
  }, [storageKey]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(alerts));
    } catch (storageError) {
      console.error("Price alert storage error:", storageError);
      setError("Browser storage is unavailable. Alerts may not persist.");
    }
  }, [alerts, storageKey]);

  const fetchPrices = useCallback(async (manual = false) => {
    if (manual) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");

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
        const coinSymbol = String(coin.symbol || "").toUpperCase();

        if (
          ASSETS.some((asset) => asset.symbol === coinSymbol) &&
          typeof coin.current_price === "number"
        ) {
          nextPrices[coinSymbol] = coin.current_price;
        }
      }

      if (!nextPrices.BTC || !nextPrices.ETH || !nextPrices.SOL) {
        throw new Error("BTC, ETH or SOL price is missing.");
      }

      setPrices(nextPrices);
      setLastUpdated(data.fetched_at || new Date().toISOString());

      setAlerts((previous) =>
        previous.map((alert) => {
          if (alert.status !== "active") return alert;

          const livePrice = nextPrices[alert.symbol];
          if (typeof livePrice !== "number") return alert;

          const reached =
            alert.condition === "above"
              ? livePrice >= alert.targetPrice
              : livePrice <= alert.targetPrice;

          if (!reached) return alert;

          return {
            ...alert,
            status: "triggered",
            triggeredAt: new Date().toISOString(),
            triggeredPrice: livePrice,
          };
        })
      );
    } catch (requestError) {
      console.error("Price alert market data error:", requestError);
      setError(
        "Live price data unavailable. Please try refreshing."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchPrices();

    // CoinGecko Demo data freshness is approximately 60 seconds.
    const intervalId = window.setInterval(() => {
      fetchPrices();
    }, 60000);

    return () => window.clearInterval(intervalId);
  }, [fetchPrices]);

  const activeAlerts = useMemo(
    () => alerts.filter((alert) => alert.status === "active"),
    [alerts]
  );

  const triggeredAlerts = useMemo(
    () => alerts.filter((alert) => alert.status === "triggered"),
    [alerts]
  );

  const selectedPrice = prices[symbol];

  const addAlert = (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    const target = Number(targetPrice);

    if (!Number.isFinite(target) || target <= 0) {
      setError("Please enter a valid target price.");
      return;
    }

    if (typeof selectedPrice !== "number") {
      setError("Current market price is not available yet.");
      return;
    }

    if (
      condition === "above" &&
      target <= selectedPrice
    ) {
      setError("For Price Above, target must be higher than current price.");
      return;
    }

    if (
      condition === "below" &&
      target >= selectedPrice
    ) {
      setError("For Price Below, target must be lower than current price.");
      return;
    }

    const newAlert = {
      id: createId(),
      symbol,
      condition,
      targetPrice: target,
      status: "active",
      createdAt: new Date().toISOString(),
      triggeredAt: null,
      triggeredPrice: null,
    };

    setAlerts((previous) => [newAlert, ...previous]);
    setTargetPrice("");
    setSuccess(`${symbol} price alert created successfully.`);
  };

  const deleteAlert = (id) => {
    setAlerts((previous) =>
      previous.filter((alert) => alert.id !== id)
    );

    setSuccess("Price alert removed.");
  };

  const clearTriggered = () => {
    setAlerts((previous) =>
      previous.filter((alert) => alert.status !== "triggered")
    );

    setSuccess("Triggered alerts cleared.");
  };

  const statusBadge = (status) => {
    if (status === "triggered") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold text-emerald-400">
          <CheckCircle2 size={12} />
          Triggered
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 text-[10px] font-bold text-blue-300">
        <Clock size={12} />
        Active
      </span>
    );
  };

  return (
    <div className="mx-auto w-full max-w-[1500px] space-y-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-tradex-electric">
            <BellRing size={15} />
            Market Intelligence
          </div>

          <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
            Price Alerts
          </h1>

          <p className="mt-1 text-sm text-tradex-muted">
            Set target prices and monitor your favourite crypto assets.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchPrices(true)}
          disabled={refreshing}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-tradex-electric/30 bg-tradex-blue/10 px-4 py-2 text-sm font-bold text-tradex-electric transition hover:bg-tradex-blue/20 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh Prices
        </button>
      </header>

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          <AlertCircle size={17} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-300">
          <span className="flex items-center gap-2">
            <CheckCircle2 size={16} />
            {success}
          </span>

          <button
            type="button"
            onClick={() => setSuccess("")}
            aria-label="Dismiss message"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {ASSETS.map((asset) => {
          const price = prices[asset.symbol];

          return (
            <div
              key={asset.symbol}
              className="rounded-2xl border border-tradex-border bg-tradex-card p-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-tradex-muted">
                    {asset.name}
                  </p>
                  <p className="mt-1 text-lg font-black text-white">
                    {asset.symbol}
                  </p>
                </div>

                <div className="rounded-xl border border-tradex-electric/20 bg-tradex-blue/10 p-2.5 text-tradex-electric">
                  <Activity size={19} />
                </div>
              </div>

              <p className="mt-4 text-xl font-black text-white">
                {loading && !price ? "Loading..." : formatPrice(price)}
              </p>

              <p className="mt-1 text-[10px] text-tradex-muted">
                Current price · USD
              </p>
            </div>
          );
        })}
      </section>

      <section className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-4">
          <div className="flex items-center gap-2 text-blue-300">
            <Bell size={17} />
            <span className="text-xs font-bold">Active Alerts</span>
          </div>
          <p className="mt-2 text-3xl font-black text-white">
            {activeAlerts.length}
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4">
          <div className="flex items-center gap-2 text-emerald-300">
            <CheckCircle2 size={17} />
            <span className="text-xs font-bold">Triggered Alerts</span>
          </div>
          <p className="mt-2 text-3xl font-black text-white">
            {triggeredAlerts.length}
          </p>
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-tradex-border bg-tradex-card">
        <div className="border-b border-tradex-border p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-tradex-blue/10 p-2 text-tradex-electric">
              <Plus size={18} />
            </div>
            <div>
              <h2 className="font-extrabold text-white">
                Create Price Alert
              </h2>
              <p className="mt-1 text-xs text-tradex-muted">
                Choose an asset, condition and target price.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={addAlert} className="space-y-4 p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <label className="block">
              <span className="mb-2 block text-xs font-bold text-tradex-muted">
                Select Asset
              </span>

              <select
                value={symbol}
                onChange={(event) => setSymbol(event.target.value)}
                className="min-h-12 w-full rounded-xl border border-tradex-border bg-tradex-background px-3 text-sm font-bold text-white outline-none focus:border-tradex-electric"
              >
                {ASSETS.map((asset) => (
                  <option key={asset.symbol} value={asset.symbol}>
                    {asset.symbol} · {asset.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-bold text-tradex-muted">
                Alert Condition
              </span>

              <select
                value={condition}
                onChange={(event) => setCondition(event.target.value)}
                className="min-h-12 w-full rounded-xl border border-tradex-border bg-tradex-background px-3 text-sm font-bold text-white outline-none focus:border-tradex-electric"
              >
                <option value="above">Price Goes Above</option>
                <option value="below">Price Goes Below</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-bold text-tradex-muted">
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
                className="min-h-12 w-full rounded-xl border border-tradex-border bg-tradex-background px-3 text-sm font-bold text-white outline-none placeholder:text-tradex-muted/60 focus:border-tradex-electric"
                required
              />
            </label>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-tradex-border bg-tradex-background/70 p-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-tradex-muted">
                Selected asset current price
              </p>
              <p className="mt-1 text-lg font-black text-white">
                {formatPrice(selectedPrice)}
              </p>
            </div>

            <button
              type="submit"
              disabled={loading || typeof selectedPrice !== "number"}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-tradex-success px-5 py-3 text-sm font-black text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <BellRing size={17} />
              Create Alert
            </button>
          </div>
        </form>
      </section>

      <section className="overflow-hidden rounded-2xl border border-tradex-border bg-tradex-card">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-tradex-border p-4 sm:p-5">
          <div>
            <h2 className="font-extrabold text-white">
              Your Alerts
            </h2>
            <p className="mt-1 text-xs text-tradex-muted">
              Manage active and triggered price alerts.
            </p>
          </div>

          {triggeredAlerts.length > 0 && (
            <button
              type="button"
              onClick={clearTriggered}
              className="text-xs font-bold text-red-300 transition hover:text-red-200"
            >
              Clear Triggered
            </button>
          )}
        </div>

        {alerts.length === 0 ? (
          <div className="px-4 py-12 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
              <Bell size={24} />
            </div>

            <p className="font-bold text-white">
              No price alerts yet
            </p>
            <p className="mt-1 text-xs text-tradex-muted">
              Create your first alert using the form above.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-tradex-border">
            {alerts.map((alert) => (
              <article
                key={alert.id}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div
                    className={`rounded-xl p-2.5 ${
                      alert.condition === "above"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-red-500/10 text-red-400"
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
                      <p className="font-black text-white">
                        {alert.symbol}
                      </p>
                      {statusBadge(alert.status)}
                    </div>

                    <p className="mt-1 text-sm text-tradex-muted">
                      Price {alert.condition === "above" ? "above" : "below"}{" "}
                      <span className="font-bold text-white">
                        {formatPrice(alert.targetPrice)}
                      </span>
                    </p>

                    <p className="mt-1 text-[10px] text-tradex-muted">
                      Created: {formatDate(alert.createdAt)}
                    </p>

                    {alert.status === "triggered" && (
                      <p className="mt-1 text-[10px] font-bold text-emerald-400">
                        Triggered at {formatPrice(alert.triggeredPrice)}
                        {" · "}
                        {formatDate(alert.triggeredAt)}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <div className="text-left sm:text-right">
                    <p className="text-[10px] text-tradex-muted">
                      Current price
                    </p>
                    <p className="mt-1 text-sm font-extrabold text-white">
                      {formatPrice(prices[alert.symbol])}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteAlert(alert.id)}
                    aria-label={`Delete ${alert.symbol} alert`}
                    className="rounded-xl border border-red-500/20 bg-red-500/5 p-2.5 text-red-300 transition hover:bg-red-500/10"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-tradex-border bg-tradex-card p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-2 text-emerald-400">
            <ShieldCheck size={19} />
          </div>

          <div className="min-w-0">
            <h3 className="text-sm font-extrabold text-white">
              Alert Monitoring Information
            </h3>

            <p className="mt-1 text-xs leading-5 text-tradex-muted">
              Prices are provided by CoinGecko and may be delayed.
              This version checks alerts approximately every 60 seconds
              while this page remains open. Alerts are saved in this
              browser on this device. Background alerts and guaranteed
              notifications require a future secure backend service.
            </p>

            <p className="mt-2 text-[10px] text-tradex-muted">
              Last price update: {formatDate(lastUpdated)}
            </p>

            <p className="mt-2 text-[10px] font-bold text-tradex-electric">
              Market data attribution: CoinGecko
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
