
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bitcoin,
  CandlestickChart,
  ChevronDown,
  Clock3,
  Globe2,
  LineChart,
  Maximize2,
  PencilRuler,
  RefreshCw,
  Search,
  ShieldCheck,
  Star,
  Wallet,
} from "lucide-react";
import {
  createChart,
  CandlestickSeries,
  LineSeries,
} from "lightweight-charts";

import SectionHeading from "../components/SectionHeading.jsx";
import { supabase } from "../lib/supabase.js";

const categories = [
  { name: "All Markets", icon: BarChart3 },
  { name: "Stocks", icon: CandlestickChart },
  { name: "Forex", icon: Globe2 },
  { name: "Crypto", icon: Bitcoin },
];

const instruments = [
  { symbol: "AAPL", name: "Apple Inc.", category: "Stocks", exchange: "NASDAQ" },
  { symbol: "MSFT", name: "Microsoft Corporation", category: "Stocks", exchange: "NASDAQ" },
  { symbol: "GOOGL", name: "Alphabet Inc.", category: "Stocks", exchange: "NASDAQ" },
  { symbol: "EUR/USD", name: "Euro / US Dollar", category: "Forex", exchange: "FX" },
  { symbol: "GBP/USD", name: "British Pound / US Dollar", category: "Forex", exchange: "FX" },
  { symbol: "USD/JPY", name: "US Dollar / Japanese Yen", category: "Forex", exchange: "FX" },
  { symbol: "BTC", name: "Bitcoin", category: "Crypto", exchange: "CoinGecko" },
  { symbol: "ETH", name: "Ethereum", category: "Crypto", exchange: "CoinGecko" },
  { symbol: "SOL", name: "Solana", category: "Crypto", exchange: "CoinGecko" },
];

const cryptoIds = {
  BTC: "bitcoin",
  ETH: "ethereum",
  SOL: "solana",
};

const timeframeDays = {
  "1D": 1,
  "1W": 7,
  "1M": 30,
  "3M": 90,
  "6M": 180,
  "1Y": 365,
};

const timeframes = Object.keys(timeframeDays);

const panel =
  "min-w-0 rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-card)] shadow-[var(--tx-shadow-card)] sm:rounded-3xl";

const button =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition active:scale-[0.98]";

function formatPrice(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return "—";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  }).format(value);
}

function formatPercent(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return "—";
  }

  return `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;
}

function formatCompact(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return "—";
  }

  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value);
}

function formatDate(value) {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not available";
  }

  return date.toLocaleString();
}

function HistoricalChart({ candles, chartType, height = 340 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container || !Array.isArray(candles) || candles.length === 0) {
      return undefined;
    }

    const rootStyles = getComputedStyle(document.documentElement);
    const background =
      rootStyles.getPropertyValue("--tx-bg-secondary").trim() || "#070B14";
    const textColor =
      rootStyles.getPropertyValue("--tx-secondary").trim() || "#9AADC5";
    const blue =
      rootStyles.getPropertyValue("--tx-blue").trim() || "#286BFF";
    const gridColor = "rgba(130, 150, 180, 0.13)";

    const chart = createChart(container, {
      width: Math.max(container.clientWidth, 1),
      height,
      layout: {
        background: { color: background },
        textColor,
        attributionLogo: true,
      },
      grid: {
        vertLines: { color: gridColor },
        horzLines: { color: gridColor },
      },
      rightPriceScale: {
        borderColor: gridColor,
      },
      timeScale: {
        borderColor: gridColor,
        timeVisible: true,
        secondsVisible: false,
      },
      crosshair: {
        vertLine: {
          color: blue,
          labelBackgroundColor: blue,
        },
        horzLine: {
          color: blue,
          labelBackgroundColor: blue,
        },
      },
      localization: {
        priceFormatter: (price) =>
          new Intl.NumberFormat("en-US", {
            maximumFractionDigits: 2,
          }).format(price),
      },
    });

    if (chartType === "Candles") {
      const series = chart.addSeries(CandlestickSeries, {
        upColor: "#20E6A1",
        downColor: "#FF647C",
        borderUpColor: "#20E6A1",
        borderDownColor: "#FF647C",
        wickUpColor: "#20E6A1",
        wickDownColor: "#FF647C",
      });

      series.setData(candles);
    } else {
      const series = chart.addSeries(LineSeries, {
        color: blue,
        lineWidth: 2,
        crosshairMarkerVisible: true,
        priceLineVisible: true,
      });

      series.setData(
        candles.map((candle) => ({
          time: candle.time,
          value: candle.close,
        }))
      );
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
  }, [candles, chartType, height]);

  return (
    <div
      ref={containerRef}
      className="relative z-10 w-full"
      style={{ height }}
      aria-label={`${chartType} historical market chart`}
    />
  );
}

function StatusBadge({ connected, children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[9px] font-bold sm:text-[10px] ${
        connected
          ? "border-[var(--tx-success)]/20 bg-[var(--tx-success)]/10 text-[var(--tx-success)]"
          : "border-[var(--tx-warning)]/20 bg-[var(--tx-warning)]/10 text-[var(--tx-warning)]"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}

export default function MarketsPage() {
  const [activeCategory, setActiveCategory] = useState("All Markets");
  const [search, setSearch] = useState("");
  const [selectedInstrument, setSelectedInstrument] = useState("BTC");
  const [favorites, setFavorites] = useState(["AAPL", "BTC"]);
  const [activeTimeframe, setActiveTimeframe] = useState("1D");
  const [chartType, setChartType] = useState("Candles");
  const [showTools, setShowTools] = useState(false);

  const [cryptoData, setCryptoData] = useState({});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [marketError, setMarketError] = useState("");
  const [fetchedAt, setFetchedAt] = useState("");

  const [candles, setCandles] = useState([]);
  const [chartLoading, setChartLoading] = useState(false);
  const [chartError, setChartError] = useState("");
  const [chartFetchedAt, setChartFetchedAt] = useState("");
  const [chartGranularity, setChartGranularity] = useState("");

  const fetchMarketData = useCallback(async (manual = false) => {
    if (manual) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setMarketError("");

    try {
      const { data, error } = await supabase.functions.invoke(
        "crypto-market-data",
        { method: "GET" }
      );

      if (error) throw error;

      if (!data?.success || !Array.isArray(data.data)) {
        throw new Error("Invalid market data response.");
      }

      const nextData = {};

      for (const coin of data.data) {
        const symbol = String(coin.symbol || "").toUpperCase();

        if (
          !["BTC", "ETH", "SOL"].includes(symbol) ||
          typeof coin.current_price !== "number"
        ) {
          continue;
        }

        nextData[symbol] = coin;
      }

      if (!nextData.BTC || !nextData.ETH || !nextData.SOL) {
        throw new Error("Some cryptocurrency data is missing.");
      }

      setCryptoData(nextData);
      setFetchedAt(data.fetched_at || new Date().toISOString());
    } catch (error) {
      console.error("Crypto market data error:", error);
      setMarketError("Live market data unavailable. Please try again.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchMarketData(false);
  }, [fetchMarketData]);

  const fetchChartData = useCallback(async () => {
    const symbol = selectedInstrument;
    const days = timeframeDays[activeTimeframe];
    const coinId = cryptoIds[symbol];

    if (!coinId || !days) {
      setCandles([]);
      setChartError(
        "Historical chart data is currently available only for BTC, ETH and SOL."
      );
      setChartLoading(false);
      setChartGranularity("");
      return;
    }

    setChartLoading(true);
    setChartError("");
    setCandles([]);
    setChartGranularity("");

    try {
      const functionName =
        `crypto-chart-data?symbol=${encodeURIComponent(symbol)}` +
        `&days=${encodeURIComponent(String(days))}`;

      const { data, error } = await supabase.functions.invoke(
        functionName,
        { method: "GET" }
      );

      if (error) throw error;

      if (
        !data?.success ||
        !Array.isArray(data.data) ||
        data.data.length === 0
      ) {
        throw new Error(
          data?.error || "Historical chart data is unavailable."
        );
      }

      const validCandles = data.data
        .filter(
          (item) =>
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
        .filter(
          (item, index, array) =>
            index === 0 || item.time > array[index - 1].time
        );

      if (validCandles.length === 0) {
        throw new Error("No valid chart candles were received.");
      }

      setCandles(validCandles);
      setChartGranularity(data.granularity || "Provider supplied");
      setChartFetchedAt(data.fetched_at || new Date().toISOString());
    } catch (error) {
      console.error("Historical chart data error:", error);
      setChartError(
        "Historical chart data unavailable. Please try refreshing."
      );
    } finally {
      setChartLoading(false);
    }
  }, [selectedInstrument, activeTimeframe]);

  useEffect(() => {
    fetchChartData();
  }, [fetchChartData]);

  const filteredInstruments = useMemo(() => {
    const query = search.trim().toLowerCase();

    return instruments.filter((item) => {
      const matchesCategory =
        activeCategory === "All Markets" ||
        item.category === activeCategory;

      const matchesSearch =
        !query ||
        item.symbol.toLowerCase().includes(query) ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const toggleFavorite = (symbol) => {
    setFavorites((current) =>
      current.includes(symbol)
        ? current.filter((item) => item !== symbol)
        : [...current, symbol]
    );
  };

  const selected = instruments.find(
    (item) => item.symbol === selectedInstrument
  );

  const selectedCrypto = cryptoData[selectedInstrument];

  const cryptoConnected = Boolean(
    cryptoData.BTC && cryptoData.ETH && cryptoData.SOL
  );

  const chartStatus = chartLoading
    ? "Loading chart data..."
    : chartError
      ? "Chart data unavailable"
      : candles.length > 0
        ? "Historical data connected"
        : "Waiting for chart data";

  const chartContent = (
    <div className="relative min-w-0 overflow-hidden rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] p-2 sm:p-3">
      {chartLoading && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[var(--tx-bg-secondary)]/95">
          <RefreshCw
            size={25}
            className="animate-spin text-[var(--tx-blue)]"
          />
          <p className="text-xs font-semibold text-[var(--tx-secondary)]">
            Loading verified historical candles...
          </p>
        </div>
      )}

      {!chartLoading && chartError && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-5 text-center">
          <Clock3 size={30} className="text-[var(--tx-warning)]" />

          <h3 className="mt-3 font-extrabold text-[var(--tx-text)]">
            Chart data unavailable
          </h3>

          <p className="mt-2 max-w-md text-xs leading-6 text-[var(--tx-secondary)]">
            {chartError}
          </p>

          <button
            type="button"
            onClick={fetchChartData}
            className={`${button} mt-4 border-[var(--tx-blue)]/25 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]`}
          >
            <RefreshCw size={14} />
            Retry chart
          </button>
        </div>
      )}

      {!chartLoading && !chartError && candles.length > 0 && (
        <HistoricalChart
          candles={candles}
          chartType={chartType}
          height={340}
        />
      )}

      {!chartLoading && !chartError && candles.length === 0 && (
        <div className="flex min-h-[320px] items-center justify-center text-xs text-[var(--tx-secondary)]">
          Waiting for verified chart data...
        </div>
      )}
    </div>
  );

  return (
    <div className="relative min-w-0 space-y-6 pb-10 sm:space-y-8">
      <div className="pointer-events-none absolute -right-28 top-28 -z-10 h-72 w-72 rounded-full bg-[var(--tx-blue)]/[0.07] blur-[100px]" />

      {/* Page heading */}
      <section>
        <SectionHeading
          eyebrow="Global Market Intelligence"
          title="Markets"
          description="Explore stocks, foreign exchange and digital asset markets."
          action={
            <Link
              to="/watchlist"
              className={`${button} border-[var(--tx-blue)]/25 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)] hover:bg-[var(--tx-blue)]/15`}
            >
              <Star size={16} />
              Watchlist
            </Link>
          }
        />
      </section>

      {/* Provider status */}
      <section className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          {
            label: "Stock Markets",
            icon: CandlestickChart,
            detail: "Stock market provider not connected.",
            status: "Pending",
            connected: false,
          },
          {
            label: "Forex Markets",
            icon: Globe2,
            detail: "Foreign exchange provider not connected.",
            status: "Pending",
            connected: false,
          },
          {
            label: "Crypto Markets",
            icon: Bitcoin,
            detail: cryptoConnected
              ? "CoinGecko market feed connected."
              : "Verified crypto feed status.",
            status: cryptoConnected
              ? "Connected"
              : loading
                ? "Loading"
                : "Unavailable",
            connected: cryptoConnected,
          },
        ].map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07 }}
              className={`${panel} p-4 sm:p-5`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--tx-blue)]/20 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
                  <Icon size={22} />
                </div>

                <StatusBadge connected={item.connected}>
                  {item.status}
                </StatusBadge>
              </div>

              <h3 className="mt-4 font-extrabold text-[var(--tx-text)]">
                {item.label}
              </h3>

              <p className="mt-2 text-xs leading-5 text-[var(--tx-secondary)]">
                {item.detail}
              </p>
            </motion.div>
          );
        })}
      </section>

      {/* Market Explorer */}
      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex min-w-0 flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--tx-blue)]">
              Discover instruments
            </p>

            <h2 className="mt-1 text-xl font-extrabold text-[var(--tx-text)] sm:text-2xl">
              Market Explorer
            </h2>

            <p className="mt-2 text-xs leading-5 text-[var(--tx-secondary)]">
              Search and explore supported market categories.
            </p>
          </div>

          <div className="relative w-full min-w-0 lg:max-w-xs">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--tx-muted)]"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search symbol or asset..."
              aria-label="Search instruments"
              className="h-12 w-full rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] pl-11 pr-4 text-sm text-[var(--tx-text)] outline-none placeholder:text-[var(--tx-muted)] transition focus:border-[var(--tx-blue)] focus:ring-2 focus:ring-[var(--tx-blue)]/10"
            />
          </div>
        </div>

        {/* Category filters */}
        <div className="mt-5 flex min-w-0 gap-2 overflow-x-auto pb-2">
          {categories.map((category) => {
            const Icon = category.icon;
            const active = activeCategory === category.name;

            return (
              <button
                key={category.name}
                type="button"
                onClick={() => setActiveCategory(category.name)}
                aria-pressed={active}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
                  active
                    ? "border-[var(--tx-success)]/30 bg-[var(--tx-success)] text-[#04140D]"
                    : "border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] text-[var(--tx-secondary)] hover:border-[var(--tx-blue)]/50 hover:text-[var(--tx-text)]"
                }`}
              >
                <Icon size={16} />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Instrument list */}
        <div className="mt-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold text-[var(--tx-text)]">
              Available Instruments
            </h3>

            <span className="text-xs text-[var(--tx-muted)]">
              {filteredInstruments.length} results
            </span>
          </div>

          <div className="space-y-2">
            {filteredInstruments.length > 0 ? (
              filteredInstruments.map((item, index) => {
                const isSelected = selectedInstrument === item.symbol;
                const isFavorite = favorites.includes(item.symbol);
                const coin = cryptoData[item.symbol];
                const isCrypto = item.category === "Crypto";

                const Icon =
                  item.category === "Stocks"
                    ? CandlestickChart
                    : item.category === "Forex"
                      ? Globe2
                      : Bitcoin;

                return (
                  <motion.div
                    key={item.symbol}
                    initial={{ opacity: 0, y: 7 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.025 }}
                    className={`flex min-w-0 flex-wrap items-center gap-3 rounded-xl border p-3 transition sm:p-4 ${
                      isSelected
                        ? "border-[var(--tx-blue)]/40 bg-[var(--tx-blue)]/[0.07]"
                        : "border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] hover:border-[var(--tx-blue)]/30"
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--tx-blue)]/20 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
                      <Icon size={21} />
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedInstrument(item.symbol)}
                      aria-pressed={isSelected}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p className="text-sm font-extrabold text-[var(--tx-text)]">
                        {item.symbol}
                      </p>

                      <p className="mt-1 break-words text-xs text-[var(--tx-secondary)]">
                        {item.name}
                      </p>
                    </button>

                    <div className="min-w-0 text-right">
                      {isCrypto && coin ? (
                        <>
                          <p className="text-xs font-extrabold text-[var(--tx-text)] sm:text-sm">
                            {formatPrice(coin.current_price)}
                          </p>

                          <p
                            className={`mt-1 text-[10px] font-bold ${
                              coin.price_change_percentage_24h >= 0
                                ? "text-[var(--tx-success)]"
                                : "text-[var(--tx-danger)]"
                            }`}
                          >
                            {formatPercent(coin.price_change_percentage_24h)}
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-xs font-semibold text-[var(--tx-secondary)]">
                            {item.category}
                          </p>

                          <p className="mt-1 text-[10px] text-[var(--tx-muted)]">
                            {item.exchange}
                          </p>
                        </>
                      )}
                    </div>

                    <StatusBadge connected={Boolean(isCrypto && coin)}>
                      {isCrypto
                        ? coin
                          ? "Live data"
                          : loading
                            ? "Loading"
                            : "Unavailable"
                        : "Pending"}
                    </StatusBadge>

                    <button
                      type="button"
                      onClick={() => toggleFavorite(item.symbol)}
                      aria-label={
                        isFavorite
                          ? `Remove ${item.symbol} from favorites`
                          : `Add ${item.symbol} to favorites`
                      }
                      aria-pressed={isFavorite}
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${
                        isFavorite
                          ? "border-[var(--tx-warning)]/30 bg-[var(--tx-warning)]/10 text-[var(--tx-warning)]"
                          : "border-[var(--tx-border)] bg-[var(--tx-card)] text-[var(--tx-muted)] hover:text-[var(--tx-warning)]"
                      }`}
                    >
                      <Star
                        size={17}
                        fill={isFavorite ? "currentColor" : "none"}
                      />
                    </button>
                  </motion.div>
                );
              })
            ) : (
              <div className="rounded-2xl border border-dashed border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] px-5 py-12 text-center">
                <Search
                  size={30}
                  className="mx-auto text-[var(--tx-muted)]"
                />

                <h3 className="mt-3 font-bold text-[var(--tx-text)]">
                  No instruments found
                </h3>

                <p className="mt-2 text-xs text-[var(--tx-secondary)]">
                  Try another symbol or category.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Professional Chart */}
      <section className={`${panel} min-w-0 overflow-hidden p-4 sm:p-6`}>
        <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--tx-blue)]">
              Professional Chart Terminal
            </p>

            <h2 className="mt-1 break-words text-xl font-extrabold text-[var(--tx-text)] sm:text-2xl">
              {selected?.symbol || "Select an instrument"}
            </h2>

            <p className="mt-1 break-words text-xs text-[var(--tx-secondary)]">
              {selected?.name || "Choose an instrument above"}
            </p>
          </div>

          <StatusBadge connected={candles.length > 0}>
            {chartStatus}
          </StatusBadge>
        </div>

        {/* Crypto summary */}
        {selectedCrypto && (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] p-4">
              <p className="text-[10px] font-bold uppercase text-[var(--tx-muted)]">
                Current Price (USD)
              </p>

              <p className="mt-2 text-xl font-extrabold text-[var(--tx-text)]">
                {formatPrice(selectedCrypto.current_price)}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] p-4">
              <p className="text-[10px] font-bold uppercase text-[var(--tx-muted)]">
                24H Change
              </p>

              <p
                className={`mt-2 text-xl font-extrabold ${
                  selectedCrypto.price_change_percentage_24h >= 0
                    ? "text-[var(--tx-success)]"
                    : "text-[var(--tx-danger)]"
                }`}
              >
                {formatPercent(selectedCrypto.price_change_percentage_24h)}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] p-4">
              <p className="text-[10px] font-bold uppercase text-[var(--tx-muted)]">
                Market Cap (USD)
              </p>

              <p className="mt-2 text-xl font-extrabold text-[var(--tx-text)]">
                {typeof selectedCrypto.market_cap === "number"
                  ? `$${formatCompact(selectedCrypto.market_cap)}`
                  : "—"}
              </p>
            </div>
          </div>
        )}

        <div className="mt-5 flex min-w-0 flex-col gap-3">
          {/* Chart type and actions */}
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 flex-wrap gap-2">
              {["Candles", "Line"].map((type) => {
                const active = chartType === type;
                const Icon =
                  type === "Candles" ? CandlestickChart : LineChart;

                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setChartType(type)}
                    aria-pressed={active}
                    className={`${button} ${
                      active
                        ? "border-[var(--tx-blue)]/40 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]"
                        : "border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] text-[var(--tx-secondary)]"
                    }`}
                  >
                    <Icon size={15} />
                    {type}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                to={`/advanced-chart/${selectedInstrument}`}
                className={`${button} border-[var(--tx-blue)]/30 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]`}
              >
                <Maximize2 size={15} />
                Full Screen
              </Link>

              <button
                type="button"
                onClick={() => setShowTools((value) => !value)}
                aria-expanded={showTools}
                className={`${button} border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] text-[var(--tx-secondary)]`}
              >
                <PencilRuler size={15} />
                Chart Tools
                <ChevronDown
                  size={14}
                  className={`transition-transform ${showTools ? "rotate-180" : ""}`}
                />
              </button>
            </div>
          </div>

          {/* Time range */}
          <div className="flex min-w-0 items-center gap-2 overflow-x-auto pb-2">
            <span className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--tx-muted)]">
              <Clock3 size={13} />
              Range
            </span>

            {timeframes.map((timeframe) => {
              const active = activeTimeframe === timeframe;

              return (
                <button
                  key={timeframe}
                  type="button"
                  onClick={() => setActiveTimeframe(timeframe)}
                  aria-pressed={active}
                  className={`min-h-9 shrink-0 rounded-lg border px-3 text-[11px] font-bold transition ${
                    active
                      ? "border-[var(--tx-success)]/30 bg-[var(--tx-success)] text-[#04140D]"
                      : "border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] text-[var(--tx-secondary)] hover:border-[var(--tx-blue)]/40"
                  }`}
                >
                  {timeframe}
                </button>
              );
            })}
          </div>

          {/* Tools */}
          {showTools && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 gap-2 rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] p-3 sm:grid-cols-2"
            >
              <div className="flex items-center gap-2 rounded-xl border border-[var(--tx-border)] bg-[var(--tx-card)] p-3">
                <Activity size={17} className="text-[var(--tx-blue)]" />

                <div className="min-w-0">
                  <p className="text-xs font-bold text-[var(--tx-text)]">
                    Indicators
                  </p>
                  <p className="text-[10px] text-[var(--tx-muted)]">
                    Advanced indicators are in development.
                  </p>
                </div>

                <span className="ml-auto text-[9px] font-bold text-[var(--tx-warning)]">
                  Coming
                </span>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-[var(--tx-border)] bg-[var(--tx-card)] p-3">
                <PencilRuler size={17} className="text-[var(--tx-blue)]" />

                <div className="min-w-0">
                  <p className="text-xs font-bold text-[var(--tx-text)]">
                    Drawing Tools
                  </p>
                  <p className="text-[10px] text-[var(--tx-muted)]">
                    Trendlines and annotations.
                  </p>
                </div>

                <span className="ml-auto text-[9px] font-bold text-[var(--tx-warning)]">
                  Coming
                </span>
              </div>
            </motion.div>
          )}

          {chartContent}

          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--tx-muted)]">
            <span>
              {candles.length > 0
                ? `${candles.length} verified candles · ${chartGranularity}`
                : "No chart candles loaded"}
            </span>

            <span>
              {chartFetchedAt
                ? `Chart updated: ${formatDate(chartFetchedAt)}`
                : ""}
            </span>
          </div>

          {/* Chart information */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { label: "Chart Type", value: chartType },
              { label: "Range", value: activeTimeframe },
              { label: "Candle Interval", value: chartGranularity || "—" },
              {
                label: "Historical Candles",
                value: candles.length > 0 ? String(candles.length) : "—",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="min-w-0 rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] p-3"
              >
                <p className="text-[9px] font-bold uppercase tracking-wider text-[var(--tx-muted)]">
                  {item.label}
                </p>

                <p className="mt-1 break-words text-xs font-bold text-[var(--tx-text)]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Market data status */}
      <section className={`${panel} p-4 sm:p-5`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-extrabold text-[var(--tx-text)]">
              Market Data Status
            </h3>

            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              {fetchedAt
                ? `Last API response: ${formatDate(fetchedAt)}`
                : "Waiting for first market data response"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => fetchMarketData(true)}
            disabled={loading || refreshing}
            className={`${button} border-[var(--tx-blue)]/25 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)] disabled:cursor-not-allowed disabled:opacity-50`}
          >
            <RefreshCw
              size={15}
              className={refreshing || loading ? "animate-spin" : ""}
            />
            {refreshing || loading ? "Refreshing..." : "Refresh Prices"}
          </button>
        </div>

        {loading && (
          <p className="mt-4 text-xs text-[var(--tx-secondary)]">
            Loading verified crypto market data...
          </p>
        )}

        {marketError && (
          <p
            role="alert"
            className="mt-4 rounded-xl border border-[var(--tx-warning)]/20 bg-[var(--tx-warning)]/10 p-3 text-xs text-[var(--tx-warning)]"
          >
            {marketError}
          </p>
        )}

        {cryptoConnected && !marketError && (
          <p className="mt-4 text-xs text-[var(--tx-success)]">
            BTC, ETH and SOL market quotes received successfully.
          </p>
        )}

        <p className="mt-3 text-[10px] text-[var(--tx-muted)]">
          Market data provided by{" "}
          <a
            href="https://www.coingecko.com/en/api"
            target="_blank"
            rel="noreferrer"
            className="font-bold text-[var(--tx-blue)] underline"
          >
            CoinGecko
          </a>
          . Prices are in USD. Data may be delayed.
        </p>
      </section>

      {/* Verified data notice */}
      <section className="rounded-2xl border border-[var(--tx-success)]/20 bg-[var(--tx-success)]/[0.05] p-4 sm:rounded-3xl sm:p-5">
        <div className="flex items-center gap-3">
          <ShieldCheck size={22} className="shrink-0 text-[var(--tx-success)]" />

          <h3 className="font-extrabold text-[var(--tx-text)]">
            Verified Market Information
          </h3>
        </div>

        <p className="mt-3 text-xs leading-6 text-[var(--tx-secondary)] sm:text-sm">
          Cryptocurrency quotes and historical candles are fetched from
          CoinGecko through Supabase Edge Functions. Stock and Forex feeds
          are not connected yet. No simulated prices or trading signals
          are displayed.
        </p>
      </section>

      {/* Quick navigation */}
      <section className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
        <Link
          to="/watchlist"
          className={`${button} min-h-12 border-[var(--tx-blue)]/25 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]`}
        >
          <Star size={17} />
          Open Watchlist
          <ArrowUpRight size={16} />
        </Link>

        <Link
          to="/orders"
          className={`${button} min-h-12 border-[var(--tx-border)] bg-[var(--tx-card)] text-[var(--tx-secondary)]`}
        >
          <Wallet size={17} />
          View Orders
          <ArrowUpRight size={16} />
        </Link>
      </section>

      <p className="text-center text-[10px] leading-5 text-[var(--tx-muted)] sm:text-xs">
        SPL TradeX Pro · Crypto quotes and historical data powered by CoinGecko.
      </p>
    </div>
  );
}
