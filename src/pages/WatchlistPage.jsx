
import React, { useState } from "react";
import {
  Star,
  Search,
  TrendingUp,
  Activity,
  Bitcoin,
  Globe2,
  ShieldCheck,
  Plus,
} from "lucide-react";
import { motion } from "framer-motion";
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

export default function WatchlistPage() {
  const [assets, setAssets] = useState(initialAssets);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredAssets = assets.filter((asset) => {
    const matchesCategory =
      activeCategory === "All" ||
      asset.category === activeCategory;

    const matchesSearch =
      asset.name.toLowerCase().includes(search.toLowerCase()) ||
      asset.symbol.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  function removeAsset(id) {
    setAssets((current) =>
      current.filter((asset) => asset.id !== id)
    );
  }

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Market tracking"
        title="My Watchlist"
        description="Keep your preferred market instruments together."
      />

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Tracked Instruments
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {assets.length} instruments in this local preview.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-3 text-xs font-bold text-blue-700">
            <Plus size={16} />
            Add instruments after market integration
          </div>
        </div>

        <div className="relative mt-6">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name or symbol..."
            aria-label="Search watchlist"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                activeCategory === category
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        {filteredAssets.length > 0 ? (
          filteredAssets.map((asset, index) => {
            const Icon = asset.icon;

            return (
              <motion.article
                key={asset.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:gap-5 sm:p-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Icon size={23} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-extrabold text-slate-900">
                    {asset.name}
                  </h3>

                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    {asset.symbol} · {asset.category}
                  </p>
                </div>

                <div className="hidden text-right sm:block">
                  <p className="text-sm font-bold text-slate-500">
                    Price unavailable
                  </p>
                  <p className="mt-1 text-xs text-amber-600">
                    Data pending
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => removeAsset(asset.id)}
                  aria-label={`Remove ${asset.name} from watchlist`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-amber-500 transition hover:bg-amber-50"
                >
                  <Star size={20} fill="currentColor" />
                </button>
              </motion.article>
            );
          })
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white px-5 py-12 text-center">
            <Search
              size={30}
              className="mx-auto text-slate-300"
            />
            <h3 className="mt-4 font-bold text-slate-800">
              No instruments found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another search or category.
            </p>
          </div>
        )}
      </section>

      <section className="rounded-3xl border border-emerald-100 bg-emerald-50/70 p-5">
        <div className="flex items-center gap-3">
          <ShieldCheck size={21} className="text-emerald-700" />
          <h3 className="font-bold text-emerald-900">
            Verified Market Data
          </h3>
        </div>

        <p className="mt-2 text-sm leading-6 text-emerald-800/80">
          Live prices and saved watchlists will be connected
          to verified market-data and secure account services.
          The current list is only a local interface preview.
        </p>
      </section>
    </div>
  );
}
