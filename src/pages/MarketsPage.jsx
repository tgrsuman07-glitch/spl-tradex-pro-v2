
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  BarChart3,
  Bitcoin,
  Globe2,
  Search,
  Clock3,
  ShieldCheck,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";

const categories = [
  { name: "All Markets", icon: BarChart3 },
  { name: "Stocks", icon: Activity },
  { name: "Forex", icon: Globe2 },
  { name: "Crypto", icon: Bitcoin },
];

const marketItems = [
  {
    name: "Stocks",
    description: "Explore global stock market instruments.",
    icon: Activity,
  },
  {
    name: "Forex",
    description: "Explore international currency pairs.",
    icon: Globe2,
  },
  {
    name: "Crypto",
    description: "Explore digital asset markets.",
    icon: Bitcoin,
  },
];

export default function MarketsPage() {
  const [activeCategory, setActiveCategory] = useState("All Markets");
  const [search, setSearch] = useState("");

  const filteredMarkets = marketItems.filter((market) => {
    const matchesCategory =
      activeCategory === "All Markets" ||
      market.name === activeCategory;

    const matchesSearch =
      market.name.toLowerCase().includes(search.toLowerCase()) ||
      market.description.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <section>
        <SectionHeading
          eyebrow="Market explorer"
          title="Explore Markets"
          description="Discover available market categories on SPL TradeX Pro."
        />

        <div className="relative max-w-xl">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search market categories..."
            aria-label="Search market categories"
            className="h-13 w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
          />
        </div>
      </section>

      <section className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const Icon = category.icon;
          const selected = activeCategory === category.name;

          return (
            <button
              key={category.name}
              type="button"
              onClick={() => setActiveCategory(category.name)}
              className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-xs font-bold transition ${
                selected
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Icon size={16} />
              {category.name}
            </button>
          );
        })}
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900">
            Market categories
          </h2>

          <span className="rounded-full bg-amber-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-700">
            Data pending
          </span>
        </div>

        {filteredMarkets.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredMarkets.map((market, index) => {
              const Icon = market.icon;

              return (
                <motion.article
                  key={market.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                      <Icon size={24} />
                    </div>

                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold text-slate-500">
                      Coming soon
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold text-slate-900">
                    {market.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {market.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs font-semibold text-amber-600">
                    <Clock3 size={15} />
                    Verified market data not connected
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white px-5 py-12 text-center">
            <Search className="mx-auto text-slate-300" size={30} />
            <h3 className="mt-4 font-bold text-slate-800">
              No categories found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try another search or select a different category.
            </p>
          </div>
        )}
      </section>

      <section className="rounded-3xl border border-emerald-100 bg-emerald-50/70 p-5">
        <div className="flex items-center gap-3">
          <ShieldCheck size={21} className="text-emerald-700" />
          <h3 className="font-bold text-emerald-900">
            Secure market information
          </h3>
        </div>
        <p className="mt-2 text-sm leading-6 text-emerald-800/80">
          Market prices and charts will be displayed only after a verified
          market-data provider is connected. No fake live prices are shown.
        </p>
      </section>
    </div>
  );
}
