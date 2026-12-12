
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bitcoin,
  CandlestickChart,
  Clock3,
  Globe2,
  Search,
  ShieldCheck,
  Star,
  TrendingUp,
  Wallet,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import GlassButton from "../components/GlassButton.jsx";

const categories = [
  { name: "All Markets", icon: BarChart3 },
  { name: "Stocks", icon: CandlestickChart },
  { name: "Forex", icon: Globe2 },
  { name: "Crypto", icon: Bitcoin },
];

const instruments = [
  {
    symbol: "AAPL",
    name: "Apple Inc.",
    category: "Stocks",
    exchange: "NASDAQ",
  },
  {
    symbol: "MSFT",
    name: "Microsoft Corporation",
    category: "Stocks",
    exchange: "NASDAQ",
  },
  {
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    category: "Stocks",
    exchange: "NASDAQ",
  },
  {
    symbol: "EUR/USD",
    name: "Euro / US Dollar",
    category: "Forex",
    exchange: "FX",
  },
  {
    symbol: "GBP/USD",
    name: "British Pound / US Dollar",
    category: "Forex",
    exchange: "FX",
  },
  {
    symbol: "USD/JPY",
    name: "US Dollar / Japanese Yen",
    category: "Forex",
    exchange: "FX",
  },
  {
    symbol: "BTC",
    name: "Bitcoin",
    category: "Crypto",
    exchange: "Digital Asset",
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    category: "Crypto",
    exchange: "Digital Asset",
  },
  {
    symbol: "SOL",
    name: "Solana",
    category: "Crypto",
    exchange: "Digital Asset",
  },
];

export default function MarketsPage() {
  const [activeCategory, setActiveCategory] = useState("All Markets");
  const [search, setSearch] = useState("");
  const [selectedInstrument, setSelectedInstrument] = useState("AAPL");
  const [favorites, setFavorites] = useState(["AAPL", "BTC"]);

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

  return (
    <div className="space-y-8 pb-4">

      {/* Header */}
      <section>
        <SectionHeading
          eyebrow="Global market explorer"
          title="Markets"
          description="Explore stocks, foreign exchange and digital asset markets."
          action={
            <Link to="/watchlist">
              <GlassButton variant="secondary">
                <Star size={16} />
                Watchlist
              </GlassButton>
            </Link>
          }
        />
      </section>

      {/* Market status */}
      <section className="grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "Stock Markets",
            icon: CandlestickChart,
            detail: "Provider pending",
          },
          {
            label: "Forex Markets",
            icon: Globe2,
            detail: "Provider pending",
          },
          {
            label: "Crypto Markets",
            icon: Bitcoin,
            detail: "Provider pending",
          },
        ].map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Icon size={22} />
                </div>

                <span className="rounded-full bg-amber-50 px-3 py-1.5 text-[10px] font-bold text-amber-700">
                  Pending
                </span>
              </div>

              <h3 className="mt-4 font-extrabold text-slate-900">
                {item.label}
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                {item.detail}
              </p>
            </motion.div>
          );
        })}
      </section>

      {/* Instrument explorer */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Discover instruments
            </p>

            <h2 className="mt-1 text-xl font-extrabold text-slate-900">
              Market Explorer
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Search and explore supported instrument categories.
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search symbol or asset..."
              aria-label="Search instruments"
              className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Category filters */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => {
            const Icon = category.icon;
            const selectedCategory =
              activeCategory === category.name;

            return (
              <button
                key={category.name}
                type="button"
                onClick={() => setActiveCategory(category.name)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-2xl border px-4 py-3 text-xs font-bold transition ${
                  selectedCategory
                    ? "border-blue-500 bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/20"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-blue-50"
                }`}
              >
                <Icon size={16} />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Instruments list */}
        <div className="mt-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-800">
              Available instruments
            </h3>

            <span className="text-xs text-slate-400">
              {filteredInstruments.length} results
            </span>
          </div>

          <div className="space-y-2">
            {filteredInstruments.length > 0 ? (
              filteredInstruments.map((item, index) => (
                <motion.div
                  key={item.symbol}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.025 }}
                  className={`flex flex-wrap items-center gap-3 rounded-2xl border p-3 transition sm:p-4 ${
                    selectedInstrument === item.symbol
                      ? "border-blue-200 bg-blue-50/50"
                      : "border-slate-100 bg-white hover:bg-slate-50"
                  }`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-blue-600">
                    {item.category === "Stocks" && (
                      <CandlestickChart size={21} />
                    )}
                    {item.category === "Forex" && (
                      <Globe2 size={21} />
                    )}
                    {item.category === "Crypto" && (
                      <Bitcoin size={21} />
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedInstrument(item.symbol)
                    }
                    className="min-w-0 flex-1 text-left"
                  >
                    <p className="text-sm font-extrabold text-slate-900">
                      {item.symbol}
                    </p>

                    <p className="mt-1 truncate text-xs text-slate-500">
                      {item.name}
                    </p>
                  </button>

                  <div className="hidden text-right sm:block">
                    <p className="text-xs font-semibold text-slate-700">
                      {item.category}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {item.exchange}
                    </p>
                  </div>

                  <span className="rounded-full bg-amber-50 px-2.5 py-1.5 text-[10px] font-bold text-amber-700">
                    No live data
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleFavorite(item.symbol)}
                    aria-label={
                      favorites.includes(item.symbol)
                        ? `Remove ${item.symbol} from favorites`
                        : `Add ${item.symbol} to favorites`
                    }
                    className={`rounded-xl border p-2.5 transition ${
                      favorites.includes(item.symbol)
                        ? "border-amber-200 bg-amber-50 text-amber-500"
                        : "border-slate-200 bg-white text-slate-400 hover:text-amber-500"
                    }`}
                  >
                    <Star
                      size={17}
                      fill={
                        favorites.includes(item.symbol)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>
                </motion.div>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 px-5 py-12 text-center">
                <Search
                  size={30}
                  className="mx-auto text-slate-300"
                />
                <h3 className="mt-3 font-bold text-slate-800">
                  No instruments found
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Try another symbol or category.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Selected instrument chart */}
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Instrument overview
            </p>

            <h2 className="mt-1 text-xl font-extrabold text-slate-900">
              {selected?.symbol || "Select an instrument"}
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              {selected?.name || "Choose an instrument above"}
            </p>
          </div>

          <span className="rounded-full bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700">
            Live feed disconnected
          </span>
        </div>

        <div className="mt-5 flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-5 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
            <BarChart3 size={30} />
          </div>

          <h3 className="mt-4 font-bold text-slate-800">
            Advanced Trading Chart
          </h3>

          <p className="mt-2 max-w-md text-xs leading-5 text-slate-500">
            Candlestick charts, multiple timeframes, technical indicators,
            drawing tools and market volume will appear after verified
            market-data integration.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {["1m", "5m", "15m", "1H", "4H", "1D", "1W"].map(
              (timeframe) => (
                <span
                  key={timeframe}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-bold text-slate-400"
                >
                  {timeframe}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="rounded-3xl border border-emerald-100 bg-emerald-50/60 p-5">
        <div className="flex items-center gap-3">
          <ShieldCheck size={22} className="text-emerald-700" />

          <h3 className="font-extrabold text-emerald-900">
            Verified market information
          </h3>
        </div>

        <p className="mt-2 text-sm leading-6 text-emerald-800/80">
          Market prices, charts and trading signals will be sourced from
          verified providers. This page currently uses an instrument
          catalogue preview, not live market data.
        </p>
      </section>

      {/* Related tools */}
      <section className="grid gap-3 sm:grid-cols-2">
        <Link to="/watchlist">
          <GlassButton variant="secondary" fullWidth>
            <Star size={17} />
            Open Watchlist
            <ArrowUpRight size={16} />
          </GlassButton>
        </Link>

        <Link to="/orders">
          <GlassButton variant="secondary" fullWidth>
            <Wallet size={17} />
            View Orders
            <ArrowUpRight size={16} />
          </GlassButton>
        </Link>
      </section>

      <p className="text-center text-xs text-slate-400">
        SPL TradeX Pro · Market data provider integration pending.
      </p>
    </div>
  );
}
