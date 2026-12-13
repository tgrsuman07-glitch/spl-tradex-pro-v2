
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
  ArrowUpRight,
  Activity,
  BarChart3,
  Bitcoin,
  CandlestickChart,
  ChevronDown,
  Clock3,
  Globe2,
  LineChart,
  Maximize2,
  Minimize2,
  PencilRuler,
  RefreshCw,
  Search,
  ShieldCheck,
  Star,
  Wallet,
  X,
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

const panelClass =
  "min-w-0 rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

const buttonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition active:scale-[0.98] sm:text-sm";

function formatPrice(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return "—";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  }).format(value);
}

function formatPercent(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return "—";

  return `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;
}

function formatDate(value) {
  if (!value) return "Not available";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleString();
}

function formatCompact(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) return "—";

  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value);
}

// Real chart renderer. No sample candles are generated.
function HistoricalChart({ candles, chartType, height = 340 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container || !Array.isArray(candles) || candles.length === 0) {
      return undefined;
    }

    const chart = createChart(container, {
      width: container.clientWidth,
      height,
      layout: {
        background: { color: "#040D1D" },
        textColor: "#94A3B8",
        attributionLogo: true,
      },
      grid: {
        vertLines: { color: "rgba(50, 80, 120, 0.16)" },
        horzLines: { color: "rgba(50, 80, 120, 0.16)" },
      },
      rightPriceScale: {
        borderColor: "rgba(100, 130, 170, 0.25)",
      },
      timeScale: {
        borderColor: "rgba(100, 130, 170, 0.25)",
        timeVisible: true,
        secondsVisible: false,
      },
      crosshair: {
        vertLine: {
          color: "rgba(35, 153, 255, 0.5)",
          labelBackgroundColor: "#1264A3",
        },
        horzLine: {
          color: "rgba(35, 153, 255, 0.5)",
          labelBackgroundColor: "#1264A3",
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
        upColor: "#16C784",
        downColor: "#EA3943",
        borderUpColor: "#16C784",
        borderDownColor: "#EA3943",
        wickUpColor: "#16C784",
        wickDownColor: "#EA3943",
      });

      series.setData(candles);
    } else {
      const series = chart.addSeries(LineSeries, {
        color: "#269BFF",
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

export default function MarketsPage() {
  const [activeCategory, setActiveCategory] = useState("All Markets");
  const [search, setSearch] = useState("");
  const [selectedInstrument, setSelectedInstrument] = useState("BTC");
  const [favorites, setFavorites] = useState(["AAPL", "BTC"]);
  const [activeTimeframe, setActiveTimeframe] = useState("1D");
  const [chartType, setChartType] = useState("Candles");
  const [showTools, setShowTools] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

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

  // Close full-screen terminal with the Escape key.
  useEffect(() => {
    if (!isFullscreen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsFullscreen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isFullscreen]);

  const filteredInstruments = useMemo(() => {
    return instruments.filter((item) => {
      const matchesCategory =
        activeCategory === "All Markets" ||
        item.category === activeCategory;

      const query = search.trim().toLowerCase();

      const matchesSearch =
        !query ||
        item.symbol.toLowerCase().includes(query) ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  function toggleFavorite(symbol) {
    setFavorites((current) =>
      current.includes(symbol)
        ? current.filter((item) => item !== symbol)
        : [...current, symbol]
    );
  }

  const selected = instruments.find(
    (item) => item.symbol === selectedInstrument
  );

  const selectedCrypto = cryptoData[selectedInstrument];
  const cryptoConnected =
    Boolean(cryptoData.BTC && cryptoData.ETH && cryptoData.SOL);

  const isCryptoSelected = Boolean(cryptoIds[selectedInstrument]);

  const chartStatus = chartLoading
    ? "Loading chart data..."
    : chartError
      ? "Chart data unavailable"
      : candles.length > 0
        ? "Historical data connected"
        : "Waiting for chart data";

  const chartStatusClass = candles.length > 0
    ? "border-tradex-success/20 bg-tradex-success/10 text-tradex-success"
    : "border-tradex-warning/20 bg-tradex-warning/10 text-tradex-warning";

  const chartContent = (
    <div className="relative min-w-0 overflow-hidden rounded-2xl border border-tradex-border bg-[#040D1D] p-2 sm:p-3">
      {chartLoading && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#040D1D]/90">
          <RefreshCw
            size={25}
            className="animate-spin text-tradex-electric"
          />
          <p className="text-xs font-semibold text-tradex-secondary">
            Loading verified historical candles...
          </p>
        </div>
      )}

      {!chartLoading && chartError && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-5 text-center">
          <Clock3 size={30} className="text-tradex-warning" />
          <h3 className="mt-3 font-extrabold text-white">
            Chart data unavailable
          </h3>
          <p className="mt-2 max-w-md text-xs leading-6 text-tradex-secondary">
            {chartError}
          </p>
          <button
            type="button"
            onClick={fetchChartData}
            className={`${buttonClass} mt-4 border-tradex-electric/25 bg-tradex-blue/10 text-tradex-electric`}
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
          height={isFullscreen ? 520 : 340}
        />
      )}

      {!chartLoading && !chartError && candles.length === 0 && (
        <div className="flex min-h-[320px] items-center justify-center text-xs text-tradex-secondary">
          Waiting for verified chart data...
        </div>
      )}
    </div>
  );

  return (
    <div className="min-w-0 space-y-7 pb-10 sm:space-y-9">
      <section>
        <SectionHeading
          eyebrow="Global market explorer"
          title="Markets"
          description="Explore stocks, foreign exchange and digital asset markets."
          action={
            <Link
              to="/watchlist"
              className={`${buttonClass} w-fit border-tradex-electric/25 bg-tradex-blue/10 text-tradex-electric hover:bg-tradex-blue/20`}
            >
              <Star size={16} />
              Watchlist
            </Link>
          }
        />
      </section>

      <section className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {[
          {
            label: "Stock Markets",
            icon: CandlestickChart,
            detail: "Stock market data provider pending",
            status: "Pending",
            connected: false,
          },
          {
            label: "Forex Markets",
            icon: Globe2,
            detail: "Foreign exchange provider pending",
            status: "Pending",
            connected: false,
          },
          {
            label: "Crypto Markets",
            icon: Bitcoin,
            detail: cryptoConnected
              ? "CoinGecko market feed connected"
              : "Connecting verified crypto feed",
            status: cryptoConnected
              ? "Live feed"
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
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className={`${panelClass} p-4 sm:p-5`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
                  <Icon size={22} />
                </div>

                <span
                  className={`rounded-full border px-2.5 py-1.5 text-[9px] font-bold sm:text-[10px] ${
                    item.connected
                      ? "border-tradex-success/20 bg-tradex-success/10 text-tradex-success"
                      : "border-tradex-warning/20 bg-tradex-warning/10 text-tradex-warning"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <h3 className="mt-4 break-words font-extrabold text-white">
                {item.label}
              </h3>
              <p className="mt-2 text-xs leading-5 text-tradex-secondary">
                {item.detail}
              </p>
            </motion.div>
          );
        })}
      </section>

      <section className={`${panelClass} p-4 sm:p-6`}>
        <div className="flex min-w-0 flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-electric sm:text-xs">
              Discover instruments
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
              Market Explorer
            </h2>
            <p className="mt-2 text-xs leading-5 text-tradex-secondary sm:text-sm">
              Search and explore supported instrument categories.
            </p>
          </div>

          <div className="relative w-full min-w-0 lg:max-w-xs">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-tradex-muted"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search symbol or asset..."
              aria-label="Search instruments"
              className="h-12 w-full rounded-2xl border border-tradex-border bg-tradex-elevated pl-11 pr-4 text-sm text-white outline-none placeholder:text-tradex-muted transition focus:border-tradex-electric focus:ring-2 focus:ring-tradex-electric/15"
            />
          </div>
        </div>

        <div className="mt-6 flex min-w-0 gap-2 overflow-x-auto pb-2">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.name;

            return (
              <button
                key={category.name}
                type="button"
                onClick={() => setActiveCategory(category.name)}
                aria-pressed={isActive}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border px-4 py-3 text-xs font-bold transition ${
                  isActive
                    ? "border-tradex-green/40 bg-tradex-green text-[#03110A] shadow-green-glow"
                    : "border-tradex-border bg-tradex-elevated text-tradex-secondary hover:border-tradex-electric/40 hover:text-white"
                }`}
              >
                <Icon size={16} />
                {category.name}
              </button>
            );
          })}
        </div>

        <div className="mt-6 min-w-0">
          <div className="mb-3 flex min-w-0 flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold text-white">
              Available instruments
            </h3>
            <span className="text-xs text-tradex-muted">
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
                    className={`flex min-w-0 flex-wrap items-center gap-3 rounded-2xl border p-3 transition sm:p-4 ${
                      isSelected
                        ? "border-tradex-electric/40 bg-tradex-blue/10"
                        : "border-tradex-border/70 bg-tradex-elevated/50 hover:border-tradex-electric/30"
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric sm:h-11 sm:w-11">
                      <Icon size={21} />
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedInstrument(item.symbol)}
                      aria-pressed={isSelected}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p className="text-sm font-extrabold text-white">
                        {item.symbol}
                      </p>
                      <p className="mt-1 break-words text-xs text-tradex-secondary">
                        {item.name}
                      </p>
                    </button>

                    <div className="min-w-0 text-right">
                      {isCrypto && coin ? (
                        <>
                          <p className="text-xs font-extrabold text-white sm:text-sm">
                            {formatPrice(coin.current_price)}
                          </p>
                          <p
                            className={`mt-1 text-[10px] font-bold ${
                              coin.price_change_percentage_24h >= 0
                                ? "text-tradex-success"
                                : "text-tradex-danger"
                            }`}
                          >
                            {formatPercent(coin.price_change_percentage_24h)}
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-xs font-semibold text-tradex-secondary">
                            {item.category}
                          </p>
                          <p className="mt-1 text-[10px] text-tradex-muted">
                            {item.exchange}
                          </p>
                        </>
                      )}
                    </div>

                    <span
                      className={`rounded-full border px-2 py-1.5 text-[9px] font-bold sm:text-[10px] ${
                        isCrypto && coin
                          ? "border-tradex-success/20 bg-tradex-success/10 text-tradex-success"
                          : "border-tradex-warning/20 bg-tradex-warning/10 text-tradex-warning"
                      }`}
                    >
                      {isCrypto
                        ? coin
                          ? "Live data"
                          : loading
                            ? "Loading"
                            : "Unavailable"
                        : "Pending"}
                    </span>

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
                          ? "border-tradex-warning/30 bg-tradex-warning/10 text-tradex-warning"
                          : "border-tradex-border bg-tradex-card text-tradex-muted hover:text-tradex-warning"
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
              <div className="rounded-2xl border border-dashed border-tradex-border bg-tradex-elevated/50 px-5 py-12 text-center">
                <Search size={30} className="mx-auto text-tradex-muted" />
                <h3 className="mt-3 font-bold text-white">
                  No instruments found
                </h3>
                <p className="mt-2 text-xs text-tradex-secondary">
                  Try another symbol or category.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className={`${panelClass} min-w-0 overflow-hidden p-4 sm:p-6`}>
        <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-electric sm:text-xs">
              Professional chart terminal
            </p>
            <h2 className="mt-1 break-words text-xl font-extrabold text-white sm:text-2xl">
              {selected?.symbol || "Select an instrument"}
            </h2>
            <p className="mt-1 break-words text-xs text-tradex-secondary">
              {selected?.name || "Choose an instrument above"}
            </p>
          </div>

          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-[10px] font-bold ${chartStatusClass}`}
          >
            <span className="h-2 w-2 rounded-full bg-current" />
            {candles.length > 0 ? "Historical data connected" : "Chart status"}
          </span>
        </div>

        {selectedCrypto && (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-tradex-border bg-tradex-elevated/60 p-4">
              <p className="text-[10px] font-bold uppercase text-tradex-muted">
                Current price (USD)
              </p>
              <p className="mt-2 text-xl font-extrabold text-white">
                {formatPrice(selectedCrypto.current_price)}
              </p>
            </div>

            <div className="rounded-xl border border-tradex-border bg-tradex-elevated/60 p-4">
              <p className="text-[10px] font-bold uppercase text-tradex-muted">
                24H change
              </p>
              <p
                className={`mt-2 text-xl font-extrabold ${
                  selectedCrypto.price_change_percentage_24h >= 0
                    ? "text-tradex-success"
                    : "text-tradex-danger"
                }`}
              >
                {formatPercent(selectedCrypto.price_change_percentage_24h)}
              </p>
            </div>

            <div className="rounded-xl border border-tradex-border bg-tradex-elevated/60 p-4">
              <p className="text-[10px] font-bold uppercase text-tradex-muted">
                Market cap (USD)
              </p>
              <p className="mt-2 text-xl font-extrabold text-white">
                {typeof selectedCrypto.market_cap === "number"
                  ? `$${formatCompact(selectedCrypto.market_cap)}`
                  : "—"}
              </p>
            </div>
          </div>
        )}

        <div className="mt-5 flex min-w-0 flex-col gap-3">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 flex-wrap gap-2">
              {["Candles", "Line"].map((type) => {
                const active = chartType === type;
                const Icon = type === "Candles" ? CandlestickChart : LineChart;

                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setChartType(type)}
                    aria-pressed={active}
                    className={`inline-flex min-h-10 items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      active
                        ? "border-tradex-electric/40 bg-tradex-blue/15 text-tradex-electric"
                        : "border-tradex-border bg-tradex-elevated text-tradex-secondary hover:text-white"
                    }`}
                  >
                    <Icon size={15} />
                    {type}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setIsFullscreen(true)}
                className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-tradex-electric/30 bg-tradex-blue/10 px-3 py-2 text-xs font-bold text-tradex-electric transition hover:bg-tradex-blue/20"
              >
                <Maximize2 size={15} />
                Full Screen
              </button>

              <button
                type="button"
                onClick={() => setShowTools((value) => !value)}
                aria-expanded={showTools}
                className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-tradex-border bg-tradex-elevated px-3 py-2 text-xs font-bold text-tradex-secondary hover:border-tradex-electric/40 hover:text-white"
              >
                <PencilRuler size={15} />
                Chart tools
                <ChevronDown
                  size={14}
                  className={`transition-transform ${showTools ? "rotate-180" : ""}`}
                />
              </button>
            </div>
          </div>

          <div className="flex min-w-0 items-center gap-2 overflow-x-auto pb-2">
            <span className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-tradex-muted">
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
                      ? "border-tradex-green/40 bg-tradex-green text-[#03110A]"
                      : "border-tradex-border bg-tradex-elevated text-tradex-secondary hover:border-tradex-electric/40 hover:text-white"
                  }`}
                >
                  {timeframe}
                </button>
              );
            })}
          </div>

          {showTools && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 gap-2 rounded-2xl border border-tradex-border bg-tradex-elevated/70 p-3 sm:grid-cols-2"
            >
              <div className="flex items-center gap-2 rounded-xl border border-tradex-border/70 bg-tradex-card p-3">
                <Activity size={17} className="text-tradex-electric" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white">Indicators</p>
                  <p className="text-[10px] text-tradex-muted">
                    Coming in the next chart update
                  </p>
                </div>
                <span className="ml-auto text-[9px] font-bold text-tradex-warning">
                  Next
                </span>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-tradex-border/70 bg-tradex-card p-3">
                <PencilRuler size={17} className="text-tradex-electric" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white">Drawing tools</p>
                  <p className="text-[10px] text-tradex-muted">
                    Trendlines and annotations
                  </p>
                </div>
                <span className="ml-auto text-[9px] font-bold text-tradex-warning">
                  Next
                </span>
              </div>
            </motion.div>
          )}

          {chartContent}

          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-tradex-muted">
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

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { label: "Chart type", value: chartType },
              { label: "Range", value: activeTimeframe },
              {
                label: "Candle interval",
                value: chartGranularity || "—",
              },
              {
                label: "Historical candles",
                value: candles.length > 0 ? String(candles.length) : "—",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="min-w-0 rounded-xl border border-tradex-border/70 bg-tradex-elevated/50 p-3"
              >
                <p className="text-[9px] font-bold uppercase tracking-wider text-tradex-muted">
                  {item.label}
                </p>
                <p className="mt-1 break-words text-xs font-bold text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${panelClass} p-4 sm:p-5`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-extrabold text-white">Market data status</h3>
            <p className="mt-1 text-xs text-tradex-secondary">
              {fetchedAt
                ? `Last API response: ${formatDate(fetchedAt)}`
                : "Waiting for first market data response"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => fetchMarketData(true)}
            disabled={loading || refreshing}
            className={`${buttonClass} border-tradex-electric/25 bg-tradex-blue/10 text-tradex-electric hover:bg-tradex-blue/20 disabled:cursor-not-allowed disabled:opacity-50`}
          >
            <RefreshCw
              size={15}
              className={refreshing || loading ? "animate-spin" : ""}
            />
            {refreshing || loading ? "Refreshing..." : "Refresh prices"}
          </button>
        </div>

        {loading && (
          <p className="mt-4 text-xs text-tradex-secondary">
            Loading verified crypto market data...
          </p>
        )}

        {marketError && (
          <p
            role="alert"
            className="mt-4 rounded-xl border border-tradex-warning/20 bg-tradex-warning/10 p-3 text-xs text-tradex-warning"
          >
            {marketError}
          </p>
        )}

        {cryptoConnected && !marketError && (
          <p className="mt-4 text-xs text-tradex-success">
            BTC, ETH and SOL market quotes received successfully.
          </p>
        )}

        <p className="mt-3 text-[10px] text-tradex-muted">
          Market data provided by{" "}
          <a
            href="https://www.coingecko.com/en/api"
            target="_blank"
            rel="noreferrer"
            className="font-bold text-tradex-electric underline"
          >
            CoinGecko
          </a>
          . Prices are in USD. Data may be delayed.
        </p>
      </section>

      <section className="rounded-2xl border border-tradex-success/20 bg-tradex-success/5 p-4 sm:rounded-3xl sm:p-5">
        <div className="flex min-w-0 items-center gap-3">
          <ShieldCheck size={22} className="shrink-0 text-tradex-success" />
          <h3 className="font-extrabold text-white">
            Verified market information
          </h3>
        </div>
        <p className="mt-3 text-xs leading-6 text-tradex-secondary sm:text-sm">
          Cryptocurrency quotes and historical candles are fetched from
          CoinGecko through protected Supabase Edge Functions. Stock and Forex
          feeds are not connected yet. No simulated prices or trading signals
          are displayed.
        </p>
      </section>

      <section className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
        <Link
          to="/watchlist"
          className={`${buttonClass} border-tradex-electric/25 bg-tradex-blue/10 text-tradex-electric hover:bg-tradex-blue/20`}
        >
          <Star size={17} />
          Open Watchlist
          <ArrowUpRight size={16} />
        </Link>

        <Link
          to="/orders"
          className={`${buttonClass} border-tradex-border bg-tradex-elevated text-tradex-secondary hover:border-tradex-electric/40 hover:text-white`}
        >
          <Wallet size={17} />
          View Orders
          <ArrowUpRight size={16} />
        </Link>
      </section>

      <p className="text-center text-[10px] leading-5 text-tradex-muted sm:text-xs">
        SPL TradeX Pro · Crypto quotes and historical data powered by CoinGecko.
      </p>

      {isFullscreen && (
        <div className="fixed inset-0 z-[100] flex h-[100dvh] flex-col overflow-hidden bg-[#030914] text-white">
          <header className="flex shrink-0 items-center justify-between gap-3 border-b border-tradex-border bg-[#071326] px-3 py-3 sm:px-5">
            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-tradex-electric">
                SPL TRADEX PRO · ADVANCED TERMINAL
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-extrabold">
                  {selected?.symbol || selectedInstrument}
                </h2>
                <span className="text-xs text-tradex-secondary">
                  {selected?.name}
                </span>
              </div>
              {selectedCrypto && (
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-white">
                    {formatPrice(selectedCrypto.current_price)}
                  </span>
                  <span
                    className={`text-xs font-bold ${
                      selectedCrypto.price_change_percentage_24h >= 0
                        ? "text-tradex-success"
                        : "text-tradex-danger"
                    }`}
                  >
                    {formatPercent(selectedCrypto.price_change_percentage_24h)}
                  </span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              aria-label="Close full-screen chart"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-tradex-border bg-tradex-elevated text-white transition hover:border-tradex-electric/50"
            >
              <X size={21} />
            </button>
          </header>

          <div className="flex shrink-0 items-center gap-2 overflow-x-auto border-b border-tradex-border bg-[#071326] px-3 py-3">
            {["Candles", "Line"].map((type) => {
              const active = chartType === type;
              const Icon = type === "Candles" ? CandlestickChart : LineChart;

              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setChartType(type)}
                  aria-pressed={active}
                  className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl border px-3 text-xs font-bold ${
                    active
                      ? "border-tradex-electric/40 bg-tradex-blue/15 text-tradex-electric"
                      : "border-tradex-border bg-tradex-elevated text-tradex-secondary"
                  }`}
                >
                  <Icon size={15} />
                  {type}
                </button>
              );
            })}

            <span className="ml-auto shrink-0 text-[10px] font-semibold text-tradex-muted">
              {chartGranularity || "Provider interval"}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2 overflow-x-auto border-b border-tradex-border bg-[#071326] px-3 py-3">
            <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-tradex-muted">
              Range
            </span>

            {timeframes.map((timeframe) => (
              <button
                key={timeframe}
                type="button"
                onClick={() => setActiveTimeframe(timeframe)}
                aria-pressed={activeTimeframe === timeframe}
                className={`min-h-9 shrink-0 rounded-lg border px-3 text-[11px] font-bold ${
                  activeTimeframe === timeframe
                    ? "border-tradex-green/40 bg-tradex-green text-[#03110A]"
                    : "border-tradex-border bg-tradex-elevated text-tradex-secondary"
                }`}
              >
                {timeframe}
              </button>
            ))}
          </div>

          <main className="min-h-0 flex-1 overflow-y-auto p-2 sm:p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className={`rounded-full border px-3 py-1.5 text-[10px] font-bold ${chartStatusClass}`}>
                {chartStatus}
              </span>

              <button
                type="button"
                onClick={fetchChartData}
                disabled={chartLoading}
                className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-tradex-electric/25 bg-tradex-blue/10 px-3 text-[11px] font-bold text-tradex-electric disabled:opacity-50"
              >
                <RefreshCw
                  size={13}
                  className={chartLoading ? "animate-spin" : ""}
                />
                Refresh chart
              </button>
            </div>

            {chartContent}

            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { label: "Instrument", value: selected?.symbol || "—" },
                { label: "Chart type", value: chartType },
                { label: "Time range", value: activeTimeframe },
                { label: "Candles", value: String(candles.length) },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-tradex-border bg-tradex-card p-3"
                >
                  <p className="text-[9px] font-bold uppercase tracking-wider text-tradex-muted">
                    {item.label}
                  </p>
                  <p className="mt-1 text-xs font-bold text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-xl border border-tradex-border bg-tradex-card p-3">
              <div className="flex items-center gap-2">
                <Activity size={16} className="text-tradex-electric" />
                <p className="text-xs font-bold text-white">
                  Advanced indicators and drawing tools
                </p>
              </div>
              <p className="mt-2 text-[10px] leading-5 text-tradex-secondary">
                SMA, EMA, RSI, MACD, Bollinger Bands and drawing tools are
                planned for the next development step. They are not active yet.
              </p>
            </div>

            <p className="mt-3 text-center text-[10px] text-tradex-muted">
              Data provided by CoinGecko where connected. Market data may be delayed.
            </p>
          </main>

          <footer className="flex shrink-0 items-center justify-between border-t border-tradex-border bg-[#071326] px-3 py-2.5">
            <span className="text-[10px] text-tradex-muted">
              SPL TradeX Pro
            </span>
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-tradex-electric/30 bg-tradex-blue/10 px-3 text-xs font-bold text-tradex-electric"
            >
              <Minimize2 size={14} />
              Exit Full Screen
            </button>
          </footer>
        </div>
      )}
    </div>
  );
}
