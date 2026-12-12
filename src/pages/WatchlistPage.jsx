
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Search,
  Activity,
  Bitcoin,
  Globe2,
  ShieldCheck,
  Plus,
  CandlestickChart,
  ArrowUpRight,
  Trash2,
  BarChart3,
  X,
  Check,
  Wallet,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading.jsx";

const catalogue = [
  { id: 1, name: "Apple Inc.", symbol: "AAPL", category: "Stocks", icon: Activity },
  { id: 2, name: "Bitcoin", symbol: "BTC", category: "Crypto", icon: Bitcoin },
  { id: 3, name: "EUR / USD", symbol: "EURUSD", category: "Forex", icon: Globe2 },
  { id: 4, name: "Microsoft Corporation", symbol: "MSFT", category: "Stocks", icon: CandlestickChart },
  { id: 5, name: "Alphabet Inc.", symbol: "GOOGL", category: "Stocks", icon: CandlestickChart },
  { id: 6, name: "Ethereum", symbol: "ETH", category: "Crypto", icon: Bitcoin },
  { id: 7, name: "Solana", symbol: "SOL", category: "Crypto", icon: Bitcoin },
  { id: 8, name: "British Pound / US Dollar", symbol: "GBPUSD", category: "Forex", icon: Globe2 },
  { id: 9, name: "US Dollar / Japanese Yen", symbol: "USDJPY", category: "Forex", icon: Globe2 },
];

const initialAssets = catalogue.filter((asset) =>
  ["AAPL", "BTC", "EURUSD"].includes(asset.symbol)
);

const categories = ["All", "Stocks", "Forex", "Crypto"];

const panelClass =
  "min-w-0 rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

export default function WatchlistPage() {
  const [assets, setAssets] = useState(initialAssets);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [showAddPanel, setShowAddPanel] = useState(false);
  const [addSearch, setAddSearch] = useState("");

  const filteredAssets = useMemo(() => {
    const query = search.trim().toLowerCase();

    return assets.filter((asset) => {
      const matchesCategory =
        activeCategory === "All" || asset.category === activeCategory;

      const matchesSearch =
        asset.name.toLowerCase().includes(query) ||
        asset.symbol.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [assets, activeCategory, search]);

  const availableAssets = useMemo(() => {
    const query = addSearch.trim().toLowerCase();

    return catalogue.filter((asset) => {
      const alreadyAdded = assets.some(
        (current) => current.symbol === asset.symbol
      );

      const matchesSearch =
        asset.name.toLowerCase().includes(query) ||
        asset.symbol.toLowerCase().includes(query) ||
        asset.category.toLowerCase().includes(query);

      return !alreadyAdded && matchesSearch;
    });
  }, [assets, addSearch]);

  function addAsset(asset) {
    setAssets((current) =>
      current.some((item) => item.symbol === asset.symbol)
        ? current
        : [...current, asset]
    );
    setShowAddPanel(false);
    setAddSearch("");
  }

  function removeAsset(symbol) {
    setAssets((current) =>
      current.filter((asset) => asset.symbol !== symbol)
    );
  }

  function restorePreview() {
    setAssets(initialAssets);
    setSearch("");
    setActiveCategory("All");
  }

  const categoryCount = (category) =>
    assets.filter((asset) => asset.category === category).length;

  return (
    <div className="min-w-0 space-y-7 pb-6 sm:space-y-9">
      <SectionHeading
        eyebrow="Personal market tracker"
        title="My Watchlist"
        description="Keep your preferred stocks, currencies and digital assets together."
        action={
          <button
            type="button"
            onClick={() => setShowAddPanel(true)}
            className="inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-xl border border-tradex-green/30 bg-tradex-green px-4 py-3 text-xs font-bold text-[#03110A] shadow-green-glow transition hover:bg-[#55FF35] sm:text-sm"
          >
            <Plus size={17} />
            Add Asset
          </button>
        }
      />

      <section className="relative isolate min-w-0 overflow-hidden rounded-3xl border border-tradex-electric/25 bg-gradient-to-br from-[#0B2850] via-[#071A35] to-[#061226] p-5 shadow-blue-glow sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-16 -z-10 h-48 w-48 rounded-full bg-tradex-blue/20 blur-3xl"
        />

        <div className="relative flex min-w-0 flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-tradex-electric">
              <Star size={19} />
              <span className="text-xs font-bold uppercase tracking-wider">
                Your tracked assets
              </span>
            </div>

            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">
              {assets.length}
            </h2>

            <p className="mt-2 text-xs leading-5 text-tradex-secondary sm:text-sm">
              Instruments currently in this local preview.
            </p>
          </div>

          <div className="flex h-16 w-16 shrink-0 items-center justify-center self-start rounded-2xl border border-tradex-electric/25 bg-tradex-blue/15 text-tradex-electric sm:h-20 sm:w-20 sm:self-auto">
            <BarChart3 size={34} />
          </div>
        </div>

        <div className="relative mt-6 grid grid-cols-3 gap-2 sm:gap-3">
          {categories.slice(1).map((category) => (
            <div
              key={category}
              className="min-w-0 rounded-xl border border-tradex-electric/15 bg-tradex-background/40 p-3 sm:rounded-2xl sm:p-4"
            >
              <p className="break-words text-[10px] font-semibold text-tradex-secondary sm:text-xs">
                {category}
              </p>
              <p className="mt-2 text-xl font-extrabold text-white sm:text-2xl">
                {categoryCount(category)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {showAddPanel && (
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className={`${panelClass} overflow-hidden p-4 sm:p-6`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-tradex-electric">
                  Asset manager
                </p>
                <h2 className="mt-1 text-lg font-extrabold text-white">
                  Add to Watchlist
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowAddPanel(false)}
                aria-label="Close add asset panel"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-border bg-tradex-elevated text-tradex-secondary hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative mt-5">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-tradex-muted"
              />
              <input
                type="search"
                value={addSearch}
                onChange={(event) => setAddSearch(event.target.value)}
                placeholder="Search available assets..."
                aria-label="Search available assets"
                className="h-12 w-full rounded-2xl border border-tradex-border bg-tradex-elevated pl-11 pr-4 text-sm text-white outline-none placeholder:text-tradex-muted focus:border-tradex-electric"
              />
            </div>

            <div className="mt-4 max-h-72 space-y-2 overflow-y-auto">
              {availableAssets.length > 0 ? (
                availableAssets.map((asset) => {
                  const Icon = asset.icon;

                  return (
                    <div
                      key={asset.symbol}
                      className="flex min-w-0 items-center gap-3 rounded-xl border border-tradex-border/70 bg-tradex-elevated/60 p-3"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-white">
                          {asset.symbol}
                        </p>
                        <p className="break-words text-xs text-tradex-secondary">
                          {asset.name}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => addAsset(asset)}
                        className="flex h-10 shrink-0 items-center gap-1.5 rounded-xl border border-tradex-green/30 bg-tradex-green/10 px-3 text-xs font-bold text-tradex-green hover:bg-tradex-green/20"
                      >
                        <Plus size={15} />
                        Add
                      </button>
                    </div>
                  );
                })
              ) : (
                <div className="rounded-xl border border-dashed border-tradex-border p-7 text-center">
                  <Check size={24} className="mx-auto text-tradex-success" />
                  <p className="mt-3 text-sm font-bold text-white">
                    No more matching assets
                  </p>
                  <p className="mt-1 text-xs text-tradex-muted">
                    All matching preview assets are already added.
                  </p>
                </div>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <section className={`${panelClass} p-4 sm:p-6`}>
        <div className="flex min-w-0 flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <h2 className="text-lg font-extrabold text-white">
              Tracked Instruments
            </h2>
            <p className="mt-1 text-xs text-tradex-secondary">
              Search, filter and manage your watchlist.
            </p>
          </div>

          <span className="w-fit rounded-full border border-tradex-electric/20 bg-tradex-blue/10 px-3 py-2 text-[10px] font-bold text-tradex-electric">
            {filteredAssets.length} Results
          </span>
        </div>

        <div className="relative mt-5 min-w-0">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-tradex-muted"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name or symbol..."
            aria-label="Search watchlist"
            className="h-12 w-full rounded-2xl border border-tradex-border bg-tradex-elevated pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-tradex-muted focus:border-tradex-electric focus:ring-2 focus:ring-tradex-electric/15"
          />
        </div>

        <div className="mt-4 flex min-w-0 gap-2 overflow-x-auto pb-2">
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`min-h-10 shrink-0 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
                  isActive
                    ? "border-tradex-green/30 bg-tradex-green text-[#03110A] shadow-green-glow"
                    : "border-tradex-border bg-tradex-elevated text-tradex-secondary hover:border-tradex-electric/40 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      <section className="min-w-0 space-y-3">
        <div className="flex items-center justify-between gap-3 px-1">
          <h2 className="text-base font-extrabold text-white sm:text-lg">
            Your Assets
          </h2>
          <span className="text-[10px] text-tradex-muted sm:text-xs">
            Local preview
          </span>
        </div>

        {filteredAssets.length > 0 ? (
          <AnimatePresence mode="popLayout">
            {filteredAssets.map((asset, index) => {
              const Icon = asset.icon;

              return (
                <motion.article
                  key={asset.symbol}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.18, delay: index * 0.025 }}
                  className={`${panelClass} flex min-w-0 flex-wrap items-center gap-3 p-3 transition hover:border-tradex-electric/40 sm:flex-nowrap sm:gap-4 sm:p-4`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
                    <Icon size={23} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="break-words text-sm font-extrabold text-white sm:text-base">
                      {asset.name}
                    </h3>
                    <p className="mt-1 break-words text-xs text-tradex-secondary">
                      {asset.symbol} · {asset.category}
                    </p>
                  </div>

                  <div className="flex min-w-0 flex-1 items-center justify-between gap-2 sm:flex-none sm:justify-end">
                    <div className="min-w-0 sm:text-right">
                      <p className="text-xs font-bold text-tradex-secondary">
                        Price unavailable
                      </p>
                      <p className="mt-1 text-[10px] font-semibold text-tradex-warning">
                        Live data pending
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeAsset(asset.symbol)}
                      aria-label={`Remove ${asset.name} from watchlist`}
                      title="Remove from watchlist"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-warning/20 bg-tradex-warning/5 text-tradex-warning transition hover:bg-tradex-warning/15"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        ) : (
          <div className={`${panelClass} border-dashed px-5 py-12 text-center`}>
            <Search size={32} className="mx-auto text-tradex-muted" />
            <h3 className="mt-4 font-bold text-white">
              No instruments found
            </h3>
            <p className="mt-2 text-xs leading-5 text-tradex-secondary">
              Try another search or category.
            </p>

            {assets.length === 0 && (
              <button
                type="button"
                onClick={restorePreview}
                className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-xl border border-tradex-electric/25 bg-tradex-blue/10 px-4 py-2.5 text-xs font-bold text-tradex-electric hover:bg-tradex-blue/20"
              >
                <Plus size={15} />
                Restore preview assets
              </button>
            )}
          </div>
        )}
      </section>

      <section className={`${panelClass} flex min-w-0 flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5`}>
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
            <Plus size={22} />
          </div>

          <div className="min-w-0">
            <h3 className="font-extrabold text-white">
              Discover more assets
            </h3>
            <p className="mt-1 text-xs leading-5 text-tradex-secondary">
              Browse the instrument catalogue.
            </p>
          </div>
        </div>

        <Link
          to="/markets"
          className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-tradex-green/30 bg-tradex-green px-4 py-3 text-xs font-bold text-[#03110A] shadow-green-glow transition hover:bg-[#55FF35] sm:w-fit"
        >
          Explore Markets
          <ArrowUpRight size={16} />
        </Link>
      </section>

      <section className="rounded-2xl border border-tradex-success/20 bg-tradex-success/5 p-4 sm:rounded-3xl sm:p-5">
        <div className="flex min-w-0 items-center gap-3">
          <ShieldCheck size={22} className="shrink-0 text-tradex-success" />
          <h3 className="font-extrabold text-white">
            Verified Market Information
          </h3>
        </div>

        <p className="mt-3 text-xs leading-6 text-tradex-secondary sm:text-sm">
          This watchlist currently uses local preview data. Live prices and
          permanently saved watchlists require verified market-data and secure
          account integration.
        </p>
      </section>

      <p className="text-center text-[10px] leading-5 text-tradex-muted sm:text-xs">
        SPL TradeX Pro · Watchlist synchronization pending.
      </p>
    </div>
  );
}
