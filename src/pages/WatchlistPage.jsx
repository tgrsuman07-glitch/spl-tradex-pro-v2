
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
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
} from "lucide-react";

import SectionHeading from "../components/SectionHeading.jsx";

const initialAssets = [
  {
    id: 1,
    name: "Apple Inc.",
    symbol: "AAPL",
    category: "Stocks",
    icon: Activity,
  },
  {
    id: 2,
    name: "Bitcoin",
    symbol: "BTC",
    category: "Crypto",
    icon: Bitcoin,
  },
  {
    id: 3,
    name: "EUR / USD",
    symbol: "EURUSD",
    category: "Forex",
    icon: Globe2,
  },
];

const categories = ["All", "Stocks", "Forex", "Crypto"];

const panelClass =
  "min-w-0 rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

export default function WatchlistPage() {
  const [assets, setAssets] = useState(initialAssets);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredAssets = useMemo(() => {
    return assets.filter((asset) => {
      const query = search.trim().toLowerCase();

      const matchesCategory =
        activeCategory === "All" ||
        asset.category === activeCategory;

      const matchesSearch =
        asset.name.toLowerCase().includes(query) ||
        asset.symbol.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [assets, activeCategory, search]);

  function removeAsset(id) {
    setAssets((current) =>
      current.filter((asset) => asset.id !== id)
    );
  }

  return (
    <div className="min-w-0 space-y-7 pb-6 sm:space-y-9">

      {/* Header */}
      <SectionHeading
        eyebrow="Personal market tracker"
        title="My Watchlist"
        description="Keep your preferred stocks, currencies and digital assets together."
        action={
          <Link
            to="/markets"
            className="inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-xl border border-tradex-green/30 bg-tradex-green px-4 py-3 text-xs font-bold text-[#03110A] shadow-green-glow transition hover:bg-[#55FF35] sm:text-sm"
          >
            <Plus size={17} />
            Explore Markets
          </Link>
        }
      />

      {/* Watchlist Summary */}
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
          {categories.slice(1).map((category) => {
            const count = assets.filter(
              (asset) => asset.category === category
            ).length;

            return (
              <div
                key={category}
                className="min-w-0 rounded-xl border border-tradex-electric/15 bg-tradex-background/40 p-3 sm:rounded-2xl sm:p-4"
              >
                <p className="break-words text-[10px] font-semibold text-tradex-secondary sm:text-xs">
                  {category}
                </p>

                <p className="mt-2 text-xl font-extrabold text-white sm:text-2xl">
                  {count}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Search and Filters */}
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

        {/* Search */}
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

        {/* Category Filters */}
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

      {/* Asset List */}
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
          filteredAssets.map((asset, index) => {
            const Icon = asset.icon;

            return (
              <motion.article
                key={asset.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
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
                    onClick={() => removeAsset(asset.id)}
                    aria-label={`Remove ${asset.name} from watchlist`}
                    title="Remove from watchlist"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-warning/20 bg-tradex-warning/5 text-tradex-warning transition hover:bg-tradex-warning/15"
                  >
                    <Star size={19} fill="currentColor" />
                  </button>
                </div>
              </motion.article>
            );
          })
        ) : (
          <div className={`${panelClass} border-dashed px-5 py-12 text-center`}>
            <Search
              size={32}
              className="mx-auto text-tradex-muted"
            />

            <h3 className="mt-4 font-bold text-white">
              No instruments found
            </h3>

            <p className="mt-2 text-xs leading-5 text-tradex-secondary">
              Try another search or category.
            </p>

            {assets.length === 0 && (
              <button
                type="button"
                onClick={() => {
                  setAssets(initialAssets);
                  setSearch("");
                  setActiveCategory("All");
                }}
                className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-xl border border-tradex-electric/25 bg-tradex-blue/10 px-4 py-2.5 text-xs font-bold text-tradex-electric hover:bg-tradex-blue/20"
              >
                <Plus size={15} />
                Restore preview assets
              </button>
            )}
          </div>
        )}
      </section>

      {/* Add More Assets */}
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

      {/* Security Notice */}
      <section className="rounded-2xl border border-tradex-success/20 bg-tradex-success/5 p-4 sm:rounded-3xl sm:p-5">
        <div className="flex min-w-0 items-center gap-3">
          <ShieldCheck
            size={22}
            className="shrink-0 text-tradex-success"
          />

          <h3 className="font-extrabold text-white">
            Verified Market Information
          </h3>
        </div>

        <p className="mt-3 text-xs leading-6 text-tradex-secondary sm:text-sm">
          This watchlist currently uses local preview data.
          Live prices and permanently saved watchlists require
          verified market-data and secure account integration.
        </p>
      </section>

      <p className="text-center text-[10px] leading-5 text-tradex-muted sm:text-xs">
        SPL TradeX Pro · Watchlist synchronization pending.
      </p>
    </div>
  );
}
