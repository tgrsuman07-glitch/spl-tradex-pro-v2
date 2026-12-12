
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  Bitcoin,
  CandlestickChart,
  Globe2,
  Search,
  ShieldCheck,
  Star,
  Wallet,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading.jsx";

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
  { symbol: "BTC", name: "Bitcoin", category: "Crypto", exchange: "Digital Asset" },
  { symbol: "ETH", name: "Ethereum", category: "Crypto", exchange: "Digital Asset" },
  { symbol: "SOL", name: "Solana", category: "Crypto", exchange: "Digital Asset" },
];

const panelClass =
  "min-w-0 rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

const buttonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition active:scale-[0.98] sm:text-sm";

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
    <div className="min-w-0 space-y-7 pb-6 sm:space-y-9">

      {/* Header */}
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

      {/* Market Categories */}
      <section className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {[
          {
            label: "Stock Markets",
            icon: CandlestickChart,
            detail: "Stock market data provider pending",
          },
          {
            label: "Forex Markets",
            icon: Globe2,
            detail: "Foreign exchange provider pending",
          },
          {
            label: "Crypto Markets",
            icon: Bitcoin,
            detail: "Digital asset provider pending",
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

                <span className="rounded-full border border-tradex-warning/20 bg-tradex-warning/10 px-2.5 py-1.5 text-[9px] font-bold text-tradex-warning sm:text-[10px]">
                  Pending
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

      {/* Instrument Explorer */}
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

        {/* Category Filters */}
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

        {/* Instruments */}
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

                    <div className="hidden min-w-0 text-right sm:block">
                      <p className="text-xs font-semibold text-tradex-secondary">
                        {item.category}
                      </p>

                      <p className="mt-1 text-[10px] text-tradex-muted">
                        {item.exchange}
                      </p>
                    </div>

                    <span className="rounded-full border border-tradex-warning/20 bg-tradex-warning/10 px-2 py-1.5 text-[9px] font-bold text-tradex-warning sm:text-[10px]">
                      No live data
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
                <Search
                  size={30}
                  className="mx-auto text-tradex-muted"
                />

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

      {/* Selected Instrument Chart */}
      <section className={`${panelClass} min-w-0 overflow-hidden p-4 sm:p-6`}>
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-electric sm:text-xs">
              Instrument overview
            </p>

            <h2 className="mt-1 break-words text-xl font-extrabold text-white sm:text-2xl">
              {selected?.symbol || "Select an instrument"}
            </h2>

            <p className="mt-1 break-words text-xs text-tradex-secondary">
              {selected?.name || "Choose an instrument above"}
            </p>
          </div>

          <span className="rounded-full border border-tradex-warning/20 bg-tradex-warning/10 px-3 py-2 text-[10px] font-bold text-tradex-warning">
            Live feed disconnected
          </span>
        </div>

        <div className="mt-5 flex min-h-64 min-w-0 flex-col items-center justify-center rounded-2xl border border-dashed border-tradex-border bg-tradex-background/70 p-5 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
            <BarChart3 size={30} />
          </div>

          <h3 className="mt-4 font-bold text-white">
            Advanced Trading Chart
          </h3>

          <p className="mt-2 max-w-md text-xs leading-5 text-tradex-secondary">
            Candlestick charts, multiple timeframes, technical indicators,
            drawing tools and market volume will appear after verified
            market-data integration.
          </p>

          <div className="mt-5 flex max-w-full flex-wrap justify-center gap-2">
            {["1m", "5m", "15m", "1H", "4H", "1D", "1W"].map(
              (timeframe) => (
                <span
                  key={timeframe}
                  className="rounded-lg border border-tradex-border bg-tradex-elevated px-3 py-2 text-[10px] font-bold text-tradex-muted"
                >
                  {timeframe}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* Security Notice */}
      <section className="rounded-2xl border border-tradex-success/20 bg-tradex-success/5 p-4 sm:rounded-3xl sm:p-5">
        <div className="flex min-w-0 items-center gap-3">
          <ShieldCheck size={22} className="shrink-0 text-tradex-success" />

          <h3 className="font-extrabold text-white">
            Verified market information
          </h3>
        </div>

        <p className="mt-3 text-xs leading-6 text-tradex-secondary sm:text-sm">
          Market prices, charts and trading signals will be sourced from
          verified providers. This page currently uses an instrument
          catalogue preview, not live market data.
        </p>
      </section>

      {/* Related Tools */}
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
        SPL TradeX Pro · Market data provider integration pending.
      </p>
    </div>
  );
}
