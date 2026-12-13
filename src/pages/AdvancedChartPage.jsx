
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  createChart,
  CandlestickSeries,
  LineSeries,
} from "lightweight-charts";
import {
  ArrowLeft,
  Activity,
  CandlestickChart,
  LineChart,
  RefreshCw,
  Settings2,
  X,
} from "lucide-react";
import { supabase } from "../lib/supabase.js";

const COINS = {
  BTC: { id: "bitcoin", name: "Bitcoin" },
  ETH: { id: "ethereum", name: "Ethereum" },
  SOL: { id: "solana", name: "Solana" },
};

const RANGES = {
  "1D": 1,
  "1W": 7,
  "1M": 30,
  "3M": 90,
  "6M": 180,
  "1Y": 365,
};

const INDICATORS = [
  { id: "sma20", label: "SMA 20", color: "#38BDF8", period: 20, type: "SMA" },
  { id: "sma50", label: "SMA 50", color: "#FACC15", period: 50, type: "SMA" },
  { id: "ema20", label: "EMA 20", color: "#39FF14", period: 20, type: "EMA" },
  { id: "ema50", label: "EMA 50", color: "#C084FC", period: 50, type: "EMA" },
];

function formatPrice(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return "—";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 6,
  }).format(value);
}

function calculateSMA(candles, period) {
  if (!Array.isArray(candles) || candles.length < period) return [];

  const result = [];

  for (let i = period - 1; i < candles.length; i++) {
    const window = candles.slice(i - period + 1, i + 1);
    const average =
      window.reduce((total, candle) => total + candle.close, 0) / period;

    result.push({
      time: candles[i].time,
      value: average,
    });
  }

  return result;
}

function calculateEMA(candles, period) {
  if (!Array.isArray(candles) || candles.length < period) return [];

  const result = [];
  const multiplier = 2 / (period + 1);

  let ema =
    candles.slice(0, period).reduce((total, candle) => total + candle.close, 0) /
    period;

  result.push({
    time: candles[period - 1].time,
    value: ema,
  });

  for (let i = period; i < candles.length; i++) {
    ema = candles[i].close * multiplier + ema * (1 - multiplier);

    result.push({
      time: candles[i].time,
      value: ema,
    });
  }

  return result;
}

function ChartCanvas({ candles, chartType, enabledIndicators, height }) {
  const containerRef = useRef(null);

  const indicatorData = useMemo(() => {
    const result = {};

    for (const indicator of INDICATORS) {
      if (!enabledIndicators[indicator.id]) continue;

      result[indicator.id] =
        indicator.type === "SMA"
          ? calculateSMA(candles, indicator.period)
          : calculateEMA(candles, indicator.period);
    }

    return result;
  }, [candles, enabledIndicators]);

  useEffect(() => {
    const container = containerRef.current;

    if (!container || !candles.length) return undefined;

    const chart = createChart(container, {
      width: container.clientWidth,
      height,
      layout: {
        background: { color: "#030914" },
        textColor: "#94A3B8",
        attributionLogo: true,
      },
      grid: {
        vertLines: { color: "rgba(50, 80, 120, 0.13)" },
        horzLines: { color: "rgba(50, 80, 120, 0.13)" },
      },
      rightPriceScale: {
        borderColor: "rgba(100, 130, 170, 0.22)",
      },
      timeScale: {
        borderColor: "rgba(100, 130, 170, 0.22)",
        timeVisible: true,
        secondsVisible: false,
      },
      crosshair: {
        vertLine: {
          color: "rgba(0, 184, 255, 0.5)",
          labelBackgroundColor: "#087BFF",
        },
        horzLine: {
          color: "rgba(0, 184, 255, 0.5)",
          labelBackgroundColor: "#087BFF",
        },
      },
    });

    if (chartType === "Candles") {
      const mainSeries = chart.addSeries(CandlestickSeries, {
        upColor: "#16C784",
        downColor: "#EA3943",
        borderUpColor: "#16C784",
        borderDownColor: "#EA3943",
        wickUpColor: "#16C784",
        wickDownColor: "#EA3943",
      });

      mainSeries.setData(candles);
    } else {
      const mainSeries = chart.addSeries(LineSeries, {
        color: "#269BFF",
        lineWidth: 2,
        priceLineVisible: true,
      });

      mainSeries.setData(
        candles.map((candle) => ({
          time: candle.time,
          value: candle.close,
        }))
      );
    }

    for (const indicator of INDICATORS) {
      const data = indicatorData[indicator.id];

      if (!enabledIndicators[indicator.id] || !data?.length) continue;

      const series = chart.addSeries(LineSeries, {
        color: indicator.color,
        lineWidth: 2,
        priceLineVisible: false,
        lastValueVisible: true,
        crosshairMarkerVisible: false,
      });

      series.setData(data);
    }

    chart.timeScale().fitContent();

    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries.length) return;

      const width = Math.floor(entries[0].contentRect.width);

      if (width > 0) {
        chart.applyOptions({ width, height });
      }
    });

    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      chart.remove();
    };
  }, [candles, chartType, enabledIndicators, height, indicatorData]);

  return <div ref={containerRef} className="w-full" style={{ height }} />;
}

export default function AdvancedChartPage() {
  const navigate = useNavigate();
  const { symbol: routeSymbol } = useParams();

  const initialSymbol = String(routeSymbol || "BTC").toUpperCase();
  const safeSymbol = COINS[initialSymbol] ? initialSymbol : "BTC";

  const [symbol, setSymbol] = useState(safeSymbol);
  const [range, setRange] = useState("1D");
  const [chartType, setChartType] = useState("Candles");
  const [candles, setCandles] = useState([]);
  const [priceData, setPriceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [granularity, setGranularity] = useState("");
  const [indicatorsOpen, setIndicatorsOpen] = useState(false);

  const [enabledIndicators, setEnabledIndicators] = useState({
    sma20: false,
    sma50: false,
    ema20: false,
    ema50: false,
  });

  const fetchChart = useCallback(async (manual = false) => {
    if (manual) setRefreshing(true);
    else setLoading(true);

    setError("");
    setCandles([]);

    try {
      const functionName =
        `crypto-chart-data?symbol=${encodeURIComponent(symbol)}` +
        `&days=${encodeURIComponent(String(RANGES[range]))}`;

      const { data, error: functionError } = await supabase.functions.invoke(
        functionName,
        { method: "GET" }
      );

      if (functionError) throw functionError;

      if (!data?.success || !Array.isArray(data.data) || !data.data.length) {
        throw new Error(data?.error || "Chart data is unavailable.");
      }

      const validCandles = data.data
        .filter((item) =>
          Number.isFinite(item.time) &&
          Number.isFinite(item.open) &&
          Number.isFinite(item.high) &&
          Number.isFinite(item.low) &&
          Number.isFinite(item.close)
        )
        .map((item) => ({
          time: Math.floor(item.time),
          open: item.open,
          high: item.high,
          low: item.low,
          close: item.close,
        }))
        .sort((a, b) => a.time - b.time)
        .filter((item, index, array) =>
          index === 0 || item.time > array[index - 1].time
        );

      if (!validCandles.length) {
        throw new Error("No valid candles received.");
      }

      setCandles(validCandles);
      setGranularity(data.granularity || "Provider supplied");
    } catch (err) {
      console.error("Advanced chart error:", err);
      setError("Chart data load nahi hua. Refresh karke dobara try karo.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [symbol, range]);

  const fetchPrice = useCallback(async () => {
    try {
      const { data, error: functionError } = await supabase.functions.invoke(
        "crypto-market-data",
        { method: "GET" }
      );

      if (functionError) throw functionError;

      if (!data?.success || !Array.isArray(data.data)) return;

      const coin = data.data.find(
        (item) => String(item.symbol).toUpperCase() === symbol
      );

      if (coin) setPriceData(coin);
    } catch (err) {
      console.error("Price fetch error:", err);
    }
  }, [symbol]);

  useEffect(() => {
    fetchChart();
  }, [fetchChart]);

  useEffect(() => {
    fetchPrice();
  }, [fetchPrice]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") navigate("/markets");
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [navigate]);

  function changeSymbol(nextSymbol) {
    setSymbol(nextSymbol);
    navigate(`/advanced-chart/${nextSymbol}`, { replace: true });
  }

  function toggleIndicator(id) {
    setEnabledIndicators((current) => ({
      ...current,
      [id]: !current[id],
    }));
  }

  const activeCount = Object.values(enabledIndicators).filter(Boolean).length;

  const chartHeight = Math.max(
    280,
    typeof window !== "undefined" ? window.innerHeight - 255 : 480
  );

  return (
    <main className="fixed inset-0 z-[200] flex h-[100dvh] flex-col overflow-hidden bg-[#030914] text-white">
      <header className="shrink-0 border-b border-[#15304F] bg-[#071326]">
        <div className="flex min-h-14 items-center justify-between gap-2 px-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => navigate("/markets")}
              aria-label="Back to markets"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1B3859] bg-[#0B1D36] text-[#00B8FF]"
            >
              <ArrowLeft size={19} />
            </button>

            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#00B8FF]">
                SPL TRADEX PRO
              </p>
              <p className="truncate text-sm font-extrabold">
                Advanced Chart Terminal
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/markets")}
            aria-label="Close chart terminal"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1B3859] bg-[#0B1D36] text-slate-300"
          >
            <X size={19} />
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto border-t border-[#15304F] px-3 py-2.5 sm:px-5">
          <select
            value={symbol}
            onChange={(event) => changeSymbol(event.target.value)}
            aria-label="Select crypto asset"
            className="min-h-10 shrink-0 rounded-xl border border-[#1B4970] bg-[#0B1D36] px-3 text-xs font-extrabold text-white outline-none"
          >
            {Object.keys(COINS).map((coin) => (
              <option key={coin} value={coin}>{coin}/USD</option>
            ))}
          </select>

          <div className="mx-1 h-7 w-px shrink-0 bg-[#1B3859]" />

          <button
            type="button"
            onClick={() => setChartType("Candles")}
            aria-pressed={chartType === "Candles"}
            className={`flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold ${
              chartType === "Candles"
                ? "border-[#00B8FF]/50 bg-[#087BFF]/15 text-[#00B8FF]"
                : "border-[#1B3859] bg-[#0B1D36] text-slate-400"
            }`}
          >
            <CandlestickChart size={15} />
            Candles
          </button>

          <button
            type="button"
            onClick={() => setChartType("Line")}
            aria-pressed={chartType === "Line"}
            className={`flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold ${
              chartType === "Line"
                ? "border-[#00B8FF]/50 bg-[#087BFF]/15 text-[#00B8FF]"
                : "border-[#1B3859] bg-[#0B1D36] text-slate-400"
            }`}
          >
            <LineChart size={15} />
            Line
          </button>

          <button
            type="button"
            onClick={() => setIndicatorsOpen((value) => !value)}
            aria-expanded={indicatorsOpen}
            className={`flex min-h-10 shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold ${
              indicatorsOpen || activeCount
                ? "border-[#39FF14]/40 bg-[#39FF14]/10 text-[#39FF14]"
                : "border-[#1B3859] bg-[#0B1D36] text-slate-300"
            }`}
          >
            <Activity size={15} />
            Indicators {activeCount > 0 ? `(${activeCount})` : ""}
          </button>

          <button
            type="button"
            onClick={() => fetchChart(true)}
            disabled={loading || refreshing}
            aria-label="Refresh chart"
            className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1B3859] bg-[#0B1D36] text-[#00B8FF] disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={loading || refreshing ? "animate-spin" : ""}
            />
          </button>
        </div>

        {indicatorsOpen && (
          <div className="border-t border-[#15304F] bg-[#08182C] px-3 py-3 sm:px-5">
            <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <Settings2 size={14} />
              Technical indicators
            </div>

            <div className="flex flex-wrap gap-2">
              {INDICATORS.map((indicator) => {
                const active = enabledIndicators[indicator.id];
                const enoughCandles = candles.length >= indicator.period;

                return (
                  <button
                    key={indicator.id}
                    type="button"
                    onClick={() => toggleIndicator(indicator.id)}
                    disabled={!enoughCandles}
                    aria-pressed={active}
                    className={`min-h-10 rounded-xl border px-3 text-xs font-bold transition disabled:cursor-not-allowed disabled:opacity-35 ${
                      active
                        ? "border-white/30 bg-white/10 text-white"
                        : "border-[#1B3859] bg-[#0B1D36] text-slate-400"
                    }`}
                  >
                    <span
                      className="mr-1.5 inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: indicator.color }}
                    />
                    {indicator.label}
                  </button>
                );
              })}
            </div>

            <p className="mt-2 text-[10px] leading-5 text-slate-500">
              Indicator calculate karne ke liye uske period jitne candles zaroori hain.
              Abhi {candles.length} candles loaded hain.
            </p>
          </div>
        )}
      </header>

      <section className="shrink-0 border-b border-[#15304F] bg-[#061226] px-3 py-3 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold text-slate-400">
              {COINS[symbol].name} · {symbol}/USD
            </p>
            <p className="mt-1 text-xl font-extrabold sm:text-2xl">
              {formatPrice(priceData?.current_price)}
            </p>
          </div>

          <div className="text-right">
            <p className="text-[10px] font-bold uppercase text-slate-500">
              24H Change
            </p>
            <p
              className={`mt-1 text-sm font-extrabold ${
                (priceData?.price_change_percentage_24h ?? 0) >= 0
                  ? "text-[#39FF14]"
                  : "text-[#EF4444]"
              }`}
            >
              {typeof priceData?.price_change_percentage_24h === "number"
                ? `${priceData.price_change_percentage_24h > 0 ? "+" : ""}${priceData.price_change_percentage_24h.toFixed(2)}%`
                : "—"}
            </p>
          </div>
        </div>
      </section>

      <nav className="flex shrink-0 items-center gap-2 overflow-x-auto border-b border-[#15304F] bg-[#071326] px-3 py-2.5 sm:px-5">
        {Object.keys(RANGES).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setRange(item)}
            aria-pressed={range === item}
            className={`min-h-9 shrink-0 rounded-lg border px-3 text-xs font-extrabold ${
              range === item
                ? "border-[#39FF14]/50 bg-[#39FF14] text-[#03110A]"
                : "border-[#1B3859] bg-[#0B1D36] text-slate-400"
            }`}
          >
            {item}
          </button>
        ))}
      </nav>

      <section className="relative min-h-0 flex-1 overflow-auto bg-[#030914]">
        {loading && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#030914]/90">
            <RefreshCw size={26} className="animate-spin text-[#00B8FF]" />
            <p className="text-xs font-semibold text-slate-400">
              Loading verified chart data...
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
            <Activity size={32} className="text-amber-400" />
            <p className="mt-3 text-sm font-bold text-white">
              Chart data unavailable
            </p>
            <p className="mt-2 max-w-sm text-xs leading-6 text-slate-400">
              {error}
            </p>
            <button
              type="button"
              onClick={() => fetchChart(true)}
              className="mt-4 rounded-xl border border-[#00B8FF]/30 bg-[#087BFF]/15 px-4 py-3 text-xs font-bold text-[#00B8FF]"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && candles.length > 0 && (
          <>
            <div className="px-2 pt-2">
              <ChartCanvas
                candles={candles}
                chartType={chartType}
                enabledIndicators={enabledIndicators}
                height={chartHeight}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-4 pb-3 text-[10px] text-slate-500">
              <span>{candles.length} historical candles · {granularity}</span>
              <span>Data by CoinGecko</span>
            </div>
          </>
        )}
      </section>

      <footer className="flex shrink-0 items-center justify-between gap-2 border-t border-[#15304F] bg-[#071326] px-3 py-2.5 text-[9px] text-slate-500 sm:px-5">
        <span>SPL TRADEX PRO · Advanced Terminal</span>
        <span>Historical data may be delayed</span>
      </footer>
    </main>
  );
}
