
import React, { useCallback, useEffect, useMemo, useState } from "react";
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
  RefreshCw,
  LoaderCircle,
  AlertCircle,
  TrendingUp,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading.jsx";
import { supabase } from "../lib/supabase.js";
import { useAuth } from "../context/AuthContext.jsx";

const catalogue = [
  { name: "Apple Inc.", symbol: "AAPL", category: "Stocks", icon: Activity },
  { name: "Bitcoin", symbol: "BTC", category: "Crypto", icon: Bitcoin },
  { name: "EUR / USD", symbol: "EURUSD", category: "Forex", icon: Globe2 },
  { name: "Microsoft Corporation", symbol: "MSFT", category: "Stocks", icon: CandlestickChart },
  { name: "Alphabet Inc.", symbol: "GOOGL", category: "Stocks", icon: CandlestickChart },
  { name: "Ethereum", symbol: "ETH", category: "Crypto", icon: Bitcoin },
  { name: "Solana", symbol: "SOL", category: "Crypto", icon: Bitcoin },
  { name: "British Pound / US Dollar", symbol: "GBPUSD", category: "Forex", icon: Globe2 },
  { name: "US Dollar / Japanese Yen", symbol: "USDJPY", category: "Forex", icon: Globe2 },
];

const categories = ["All", "Stocks", "Forex", "Crypto"];

const panel =
  "min-w-0 rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-card)] shadow-[var(--tx-shadow-card)]";

const toDatabaseType = (category) => category.toLowerCase();

const fromDatabaseRow = (row) => {
  const asset = catalogue.find(
    (item) =>
      item.symbol === row.symbol &&
      toDatabaseType(item.category) === row.market_type
  );

  return {
    name: row.display_name || asset?.name || row.symbol,
    symbol: row.symbol,
    category:
      asset?.category ||
      (row.market_type === "stocks"
        ? "Stocks"
        : row.market_type === "crypto"
          ? "Crypto"
          : "Forex"),
    icon: asset?.icon || Activity,
  };
};

function CategoryBadge({ category }) {
  const styles = {
    Stocks: "bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]",
    Crypto: "bg-[var(--tx-purple)]/10 text-[var(--tx-purple)]",
    Forex: "bg-[var(--tx-success)]/10 text-[var(--tx-success)]",
  };

  return (
    <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${styles[category] || ""}`}>
      {category}
    </span>
  );
}

export default function WatchlistPage() {
  const { user, isAuthenticated } = useAuth();

  const [assets, setAssets] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [showAddPanel, setShowAddPanel] = useState(false);
  const [addSearch, setAddSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [savingSymbol, setSavingSymbol] = useState("");
  const [removingSymbol, setRemovingSymbol] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadWatchlist = useCallback(async () => {
    if (!user?.id) {
      setAssets([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const { data, error: fetchError } = await supabase
        .from("watchlists")
        .select("id, symbol, market_type, display_name, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;

      setAssets((data || []).map(fromDatabaseRow));
    } catch (err) {
      console.error("Watchlist loading failed:", err);
      setError(err.message || "Unable to load your watchlist.");
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    loadWatchlist();
  }, [loadWatchlist]);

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
        (current) =>
          current.symbol === asset.symbol &&
          current.category === asset.category
      );

      const matchesSearch =
        asset.name.toLowerCase().includes(query) ||
        asset.symbol.toLowerCase().includes(query) ||
        asset.category.toLowerCase().includes(query);

      return !alreadyAdded && matchesSearch;
    });
  }, [assets, addSearch]);

  async function addAsset(asset) {
    if (!user?.id || savingSymbol) return;

    setSavingSymbol(asset.symbol);
    setError("");
    setNotice("");

    try {
      const { error: insertError } = await supabase
        .from("watchlists")
        .insert({
          user_id: user.id,
          symbol: asset.symbol,
          market_type: toDatabaseType(asset.category),
          display_name: asset.name,
        });

      if (insertError) throw insertError;

      setAssets((current) => [...current, asset]);
      setShowAddPanel(false);
      setAddSearch("");
      setNotice(`${asset.symbol} added to your watchlist.`);
    } catch (err) {
      console.error("Watchlist insert failed:", err);

      setError(
        err.code === "23505"
          ? "This asset is already in your watchlist."
          : err.message || "Unable to add this asset."
      );
    } finally {
      setSavingSymbol("");
    }
  }

  async function removeAsset(asset) {
    if (!user?.id || removingSymbol) return;

    setRemovingSymbol(asset.symbol);
    setError("");
    setNotice("");

    try {
      const { error: deleteError } = await supabase
        .from("watchlists")
        .delete()
        .eq("user_id", user.id)
        .eq("symbol", asset.symbol)
        .eq("market_type", toDatabaseType(asset.category));

      if (deleteError) throw deleteError;

      setAssets((current) =>
        current.filter(
          (item) =>
            !(
              item.symbol === asset.symbol &&
              item.category === asset.category
            )
        )
      );

      setNotice(`${asset.symbol} removed from your watchlist.`);
    } catch (err) {
      console.error("Watchlist delete failed:", err);
      setError(err.message || "Unable to remove this asset.");
    } finally {
      setRemovingSymbol("");
    }
  }

  const categoryCount = (category) =>
    assets.filter((asset) => asset.category === category).length;

  if (!isAuthenticated || !user?.id) {
    return (
      <div className={`${panel} p-8 text-center`}>
        <ShieldCheck size={34} className="mx-auto text-[var(--tx-blue)]" />

        <h2 className="mt-4 text-lg font-bold text-[var(--tx-text)]">
          Sign in required
        </h2>

        <p className="mt-2 text-sm text-[var(--tx-secondary)]">
          Please sign in to access your personal watchlist.
        </p>

        <Link
          to="/login"
          className="mt-5 inline-flex rounded-xl bg-[var(--tx-green)] px-5 py-3 text-sm font-bold text-[#04150F]"
        >
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="relative min-w-0 space-y-6 pb-8 sm:space-y-8">
      <div className="pointer-events-none absolute -right-24 top-20 -z-10 h-64 w-64 rounded-full bg-[var(--tx-blue)]/[0.07] blur-[100px]" />

      {/* Header */}
      <SectionHeading
        eyebrow="Personal Market Tracker"
        title="My Watchlist"
        description="Your saved stocks, currencies and digital assets."
        action={
          <button
            type="button"
            onClick={() => {
              setShowAddPanel(true);
              setError("");
              setNotice("");
            }}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--tx-green)] px-4 py-3 text-xs font-bold text-[#04150F] shadow-[var(--tx-shadow-card)] transition hover:brightness-110 active:scale-95 sm:text-sm"
          >
            <Plus size={17} />
            Add Asset
          </button>
        }
      />

      {/* Watchlist Hero */}
      <section className="relative isolate overflow-hidden rounded-[26px] border border-[var(--tx-blue)]/20 bg-[var(--tx-card)] p-5 shadow-[var(--tx-shadow-card)] sm:rounded-[30px] sm:p-7">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,var(--tx-blue)_0%,transparent_55%)] opacity-[0.12]" />

        <div className="pointer-events-none absolute -right-10 -top-16 -z-10 h-52 w-52 rounded-full border border-[var(--tx-blue)]/15" />

        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[var(--tx-blue)]">
              <Star size={17} />
              <span className="text-[10px] font-bold uppercase tracking-[0.18em]">
                Your tracked assets
              </span>
            </div>

            <h2 className="mt-3 text-4xl font-black text-[var(--tx-text)] sm:text-5xl">
              {assets.length}
            </h2>

            <p className="mt-2 text-xs text-[var(--tx-secondary)]">
              Assets saved securely to your account.
            </p>
          </div>

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[var(--tx-blue)]/20 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)] sm:h-20 sm:w-20">
            <BarChart3 size={34} />
          </div>
        </div>

        <div className="mt-7 grid grid-cols-3 gap-2 sm:gap-3">
          {categories.slice(1).map((category) => (
            <div
              key={category}
              className="min-w-0 rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] p-3 sm:rounded-2xl sm:p-4"
            >
              <p className="break-words text-[10px] font-semibold text-[var(--tx-secondary)] sm:text-xs">
                {category}
              </p>

              <p className="mt-2 text-xl font-extrabold text-[var(--tx-text)] sm:text-2xl">
                {categoryCount(category)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Messages */}
      <AnimatePresence>
        {(error || notice) && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            role="status"
            className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
              error
                ? "border-[var(--tx-danger)]/25 bg-[var(--tx-danger)]/10 text-[var(--tx-danger)]"
                : "border-[var(--tx-success)]/25 bg-[var(--tx-success)]/10 text-[var(--tx-success)]"
            }`}
          >
            {error ? (
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
            ) : (
              <Check size={18} className="mt-0.5 shrink-0" />
            )}

            <p className="min-w-0 flex-1 break-words">
              {error || notice}
            </p>

            <button
              type="button"
              onClick={() => {
                setError("");
                setNotice("");
              }}
              aria-label="Dismiss message"
              className="shrink-0"
            >
              <X size={17} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Asset Panel */}
      <AnimatePresence>
        {showAddPanel && (
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className={`${panel} overflow-hidden p-4 sm:p-6`}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--tx-blue)]">
                  Asset Manager
                </p>

                <h2 className="mt-1 text-lg font-extrabold text-[var(--tx-text)]">
                  Add to Watchlist
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShowAddPanel(false)}
                aria-label="Close add asset panel"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] text-[var(--tx-secondary)] hover:text-[var(--tx-text)]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative mt-5">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--tx-muted)]"
              />

              <input
                type="search"
                value={addSearch}
                onChange={(event) => setAddSearch(event.target.value)}
                placeholder="Search available assets..."
                aria-label="Search available assets"
                className="tx-input h-12 w-full rounded-xl pl-11 pr-4 text-sm"
              />
            </div>

            <div className="mt-4 max-h-72 space-y-2 overflow-y-auto">
              {availableAssets.length > 0 ? (
                availableAssets.map((asset) => {
                  const Icon = asset.icon;

                  return (
                    <div
                      key={`${asset.category}-${asset.symbol}`}
                      className="flex min-w-0 items-center gap-3 rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] p-3"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-[var(--tx-text)]">
                          {asset.symbol}
                        </p>

                        <p className="break-words text-xs text-[var(--tx-secondary)]">
                          {asset.name}
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled={Boolean(savingSymbol)}
                        onClick={() => addAsset(asset)}
                        className="flex h-10 shrink-0 items-center gap-1.5 rounded-xl border border-[var(--tx-success)]/25 bg-[var(--tx-success)]/10 px-3 text-xs font-bold text-[var(--tx-success)] hover:bg-[var(--tx-success)]/15 disabled:opacity-50"
                      >
                        {savingSymbol === asset.symbol ? (
                          <LoaderCircle size={15} className="animate-spin" />
                        ) : (
                          <Plus size={15} />
                        )}
                        Add
                      </button>
                    </div>
                  );
                })
              ) : (
                <div className="rounded-xl border border-dashed border-[var(--tx-border)] p-7 text-center">
                  <Check size={24} className="mx-auto text-[var(--tx-success)]" />

                  <p className="mt-3 text-sm font-bold text-[var(--tx-text)]">
                    No matching assets available
                  </p>

                  <p className="mt-1 text-xs text-[var(--tx-secondary)]">
                    Matching catalogue assets may already be saved.
                  </p>
                </div>
              )}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Search and Filters */}
      <section className={`${panel} p-4 sm:p-6`}>
        <div className="flex min-w-0 flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-extrabold text-[var(--tx-text)]">
              Tracked Instruments
            </h2>

            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              Search, filter and manage your saved assets.
            </p>
          </div>

          <span className="w-fit rounded-full border border-[var(--tx-blue)]/20 bg-[var(--tx-blue)]/10 px-3 py-2 text-[10px] font-bold text-[var(--tx-blue)]">
            {filteredAssets.length} Results
          </span>
        </div>

        <div className="relative mt-5">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--tx-muted)]"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search name or symbol..."
            aria-label="Search watchlist"
            className="tx-input h-12 w-full rounded-xl pl-11 pr-4 text-sm"
          />
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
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
                    ? "border-transparent bg-[var(--tx-green)] text-[#04150F]"
                    : "border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] text-[var(--tx-secondary)] hover:border-[var(--tx-blue)] hover:text-[var(--tx-text)]"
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
          <h2 className="text-base font-extrabold text-[var(--tx-text)] sm:text-lg">
            Your Assets
          </h2>

          <button
            type="button"
            onClick={loadWatchlist}
            disabled={loading}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--tx-blue)] disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className={`${panel} flex items-center justify-center gap-3 p-10 text-sm text-[var(--tx-secondary)]`}>
            <LoaderCircle size={20} className="animate-spin text-[var(--tx-blue)]" />
            Loading your watchlist...
          </div>
        ) : error && assets.length === 0 ? (
          <div className={`${panel} p-8 text-center`}>
            <AlertCircle size={30} className="mx-auto text-[var(--tx-warning)]" />

            <p className="mt-3 text-sm font-bold text-[var(--tx-text)]">
              Watchlist could not be loaded
            </p>

            <button
              type="button"
              onClick={loadWatchlist}
              className="mt-4 rounded-xl border border-[var(--tx-blue)]/30 px-4 py-2 text-xs font-bold text-[var(--tx-blue)]"
            >
              Try Again
            </button>
          </div>
        ) : filteredAssets.length > 0 ? (
          <AnimatePresence mode="popLayout">
            {filteredAssets.map((asset, index) => {
              const Icon = asset.icon;

              return (
                <motion.article
                  key={`${asset.category}-${asset.symbol}`}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.18, delay: index * 0.025 }}
                  className={`${panel} flex min-w-0 flex-wrap items-center gap-3 p-3 transition hover:border-[var(--tx-blue)]/40 sm:flex-nowrap sm:gap-4 sm:p-4`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--tx-blue)]/20 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
                    <Icon size={23} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="break-words text-sm font-extrabold text-[var(--tx-text)] sm:text-base">
                      {asset.name}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="text-xs text-[var(--tx-secondary)]">
                        {asset.symbol}
                      </span>

                      <CategoryBadge category={asset.category} />
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-1 items-center justify-between gap-2 sm:flex-none sm:justify-end">
                    <div className="min-w-0 sm:text-right">
                      <p className="text-xs font-bold text-[var(--tx-secondary)]">
                        Price unavailable
                      </p>

                      <p className="mt-1 text-[10px] font-semibold text-[var(--tx-warning)]">
                        Live data not connected
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={Boolean(removingSymbol)}
                      onClick={() => removeAsset(asset)}
                      aria-label={`Remove ${asset.name} from watchlist`}
                      title="Remove from watchlist"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--tx-danger)]/20 bg-[var(--tx-danger)]/5 text-[var(--tx-danger)] transition hover:bg-[var(--tx-danger)]/10 disabled:opacity-50"
                    >
                      {removingSymbol === asset.symbol ? (
                        <LoaderCircle size={17} className="animate-spin" />
                      ) : (
                        <Trash2 size={17} />
                      )}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        ) : (
          <div className={`${panel} border-dashed px-5 py-12 text-center`}>
            <Search size={32} className="mx-auto text-[var(--tx-muted)]" />

            <h3 className="mt-4 font-bold text-[var(--tx-text)]">
              {assets.length === 0 ? "Your watchlist is empty" : "No matching assets"}
            </h3>

            <p className="mt-2 text-xs leading-5 text-[var(--tx-secondary)]">
              {assets.length === 0
                ? "Add your favourite instruments to start tracking them here."
                : "Try another search term or category."}
            </p>

            {assets.length === 0 && (
              <button
                type="button"
                onClick={() => setShowAddPanel(true)}
                className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-xl bg-[var(--tx-green)] px-4 py-2.5 text-xs font-bold text-[#04150F]"
              >
                <Plus size={15} />
                Add Your First Asset
              </button>
            )}
          </div>
        )}
      </section>

      {/* Discover Markets */}
      <section className={`${panel} flex min-w-0 flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5`}>
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--tx-blue)]/20 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
            <TrendingUp size={22} />
          </div>

          <div className="min-w-0">
            <h3 className="font-extrabold text-[var(--tx-text)]">
              Discover More Assets
            </h3>

            <p className="mt-1 text-xs leading-5 text-[var(--tx-secondary)]">
              Browse the available instrument catalogue.
            </p>
          </div>
        </div>

        <Link
          to="/markets"
          className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--tx-green)] px-4 py-3 text-xs font-bold text-[#04150F] transition hover:brightness-110 sm:w-fit"
        >
          Explore Markets
          <ArrowUpRight size={16} />
        </Link>
      </section>

      {/* Security */}
      <section className="rounded-2xl border border-[var(--tx-success)]/20 bg-[var(--tx-success)]/5 p-4 sm:rounded-3xl sm:p-5">
        <div className="flex min-w-0 items-center gap-3">
          <ShieldCheck size={22} className="shrink-0 text-[var(--tx-success)]" />

          <h3 className="font-extrabold text-[var(--tx-text)]">
            Account-Protected Watchlist
          </h3>
        </div>

        <p className="mt-3 text-xs leading-6 text-[var(--tx-secondary)] sm:text-sm">
          Your saved instruments are stored in your account. Row-level
          security should restrict access to your own watchlist. Live market
          prices are not connected yet.
        </p>
      </section>

      <p className="text-center text-[10px] leading-5 text-[var(--tx-muted)] sm:text-xs">
        SPL TradeX Pro · Secure Watchlist
      </p>
    </div>
  );
}
