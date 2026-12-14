import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ClipboardList, ArrowUpRight, ArrowDownRight, Clock3, ShieldCheck,
  Search, Activity, CandlestickChart, History, LockKeyhole,
  RefreshCw, TrendingUp, ArrowDownToLine, ArrowUpFromLine, Headphones,
  CheckCircle2, CircleAlert, Sparkles, CalendarDays,
} from "lucide-react";

const filters = ["All Orders", "Buy", "Sell", "Pending", "Executed"];

const panel = "min-w-0 rounded-[22px] border border-white/[0.09] bg-[linear-gradient(145deg,rgba(17,35,58,.96),rgba(8,18,33,.98))] shadow-[0_18px_48px_rgba(0,0,0,.28)]";

const actionBase = "group relative flex min-h-[82px] min-w-0 items-center gap-3 overflow-hidden rounded-2xl border px-3 py-3 transition duration-200 active:scale-[.98]";

function MetricCard({ label, value, note, icon: Icon, tone, delay }) {
  const tones = {
    blue: "border-blue-400/70 from-[#1768F5] via-[#123A91] to-[#071A42] text-sky-100 shadow-[0_0_30px_rgba(36,123,255,.32)]",
    green: "border-emerald-300/70 from-[#00D98D] via-[#087A58] to-[#062B24] text-emerald-50 shadow-[0_0_30px_rgba(0,240,160,.28)]",
    violet: "border-violet-400/70 from-[#8D35F2] via-[#4A1A9A] to-[#1B0D42] text-violet-100 shadow-[0_0_30px_rgba(166,77,255,.30)]",
    gold: "border-amber-300/70 from-[#E5A12C] via-[#875316] to-[#2B1A08] text-amber-100 shadow-[0_0_30px_rgba(255,194,71,.26)]",
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: .35 }}
      className={`relative min-w-0 overflow-hidden rounded-[20px] border bg-gradient-to-br p-4 ${tones[tone]}`}
    >
      <div className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-current opacity-[.07] blur-2xl" />
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-slate-300">{label}</p>
          <p className="mt-3 text-xl font-black tracking-tight text-white sm:text-2xl">{value}</p>
          <p className="mt-1 text-[9px] leading-4 text-slate-400">{note}</p>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-current/20 bg-current/10">
          <Icon size={21} />
        </span>
      </div>
    </motion.div>
  );
}

function ActionLink({ to, icon: Icon, label, detail, tone = "blue" }) {
  const styles = {
    green: "border-emerald-300/70 bg-gradient-to-br from-[#00F0A0] to-[#00B978] text-[#031B13] shadow-[0_0_26px_rgba(0,240,160,.32)]",
    blue: "border-blue-300/60 bg-gradient-to-br from-[#1268E8] to-[#103B92] text-white shadow-[0_0_24px_rgba(36,123,255,.24)]",
    violet: "border-violet-300/60 bg-gradient-to-br from-[#772BDF] to-[#35116F] text-white shadow-[0_0_24px_rgba(166,77,255,.24)]",
    gold: "border-amber-300/60 bg-gradient-to-br from-[#A96B17] to-[#49300D] text-amber-50 shadow-[0_0_24px_rgba(255,194,71,.20)]",
  };
  return (
    <Link to={to} className={`${actionBase} ${styles[tone]}`}>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-current/20 bg-black/10">
        <Icon size={21} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs font-extrabold">{label}</span>
        <span className="mt-1 block truncate text-[9px] opacity-70">{detail}</span>
      </span>
      <ArrowUpRight size={16} className="shrink-0 opacity-70 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

export default function OrdersPage() {
  const [activeFilter, setActiveFilter] = useState("All Orders");
  const [search, setSearch] = useState("");

  // Real order history is intentionally not fabricated. Connect an authorized
  // broker feed and verified backend order source before showing live figures.
  const orders = [];

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesSearch = `${order.symbol} ${order.type} ${order.status}`.toLowerCase().includes(query);
      const matchesFilter =
        activeFilter === "All Orders" ||
        (activeFilter === "Buy" && order.type === "Buy") ||
        (activeFilter === "Sell" && order.type === "Sell") ||
        (activeFilter === "Pending" && order.status === "Pending") ||
        (activeFilter === "Executed" && order.status === "Executed");
      return matchesSearch && matchesFilter;
    });
  }, [orders, activeFilter, search]);

  const stats = [
    { label: "Total Orders", value: "—", note: "Verified order records", icon: ClipboardList, tone: "blue" },
    { label: "Successful Orders", value: "—", note: "Broker execution data", icon: CheckCircle2, tone: "green" },
    { label: "Pending Orders", value: "—", note: "Live broker status", icon: Clock3, tone: "violet" },
    { label: "Cancelled Orders", value: "—", note: "Verified order history", icon: CircleAlert, tone: "gold" },
  ];

  return (
    <div className="mx-auto min-w-0 max-w-[1180px] space-y-5 pb-8 sm:space-y-7">
      {/* Page identity */}
      <section className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-sky-400/30 bg-gradient-to-br from-sky-500/20 to-blue-600/10 text-sky-300 shadow-[0_0_24px_rgba(39,191,255,.12)]">
            <TrendingUp size={23} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[.2em] text-sky-300">SPL TradeX Pro</p>
            <p className="mt-0.5 truncate text-xs text-slate-400">Trading workspace · Order management</p>
          </div>
        </div>
        <Link to="/notifications" aria-label="Notifications" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[.04] text-slate-300">
          <Activity size={18} />
        </Link>
      </section>

      {/* Hero banner */}
      <section className="relative isolate overflow-hidden rounded-[26px] border border-sky-300/55 bg-[radial-gradient(ellipse_at_82%_58%,rgba(0,240,160,.24),transparent_38%),radial-gradient(ellipse_at_50%_0%,rgba(36,123,255,.32),transparent_48%),linear-gradient(115deg,#061A42,#0A2C68_55%,#061A31)] p-5 shadow-[0_18px_55px_rgba(0,0,0,.32)] sm:p-7">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-sky-300/10" />
        <div className="pointer-events-none absolute -right-8 -top-12 h-48 w-48 rounded-full border border-blue-300/10" />
        <div className="relative flex min-w-0 items-center justify-between gap-3">
          <div className="min-w-0 max-w-[680px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/15 px-3 py-1.5 text-[10px] font-extrabold text-emerald-200 shadow-[0_0_18px_rgba(0,240,160,.18)]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#20E6A1]" />
              YOUR TRADING JOURNEY
            </span>
            <h1 className="mt-4 text-[29px] font-black leading-tight tracking-tight text-white drop-shadow-[0_3px_18px_rgba(24,200,255,.20)] sm:text-4xl">
              Manage Your <span className="text-emerald-300">Orders</span>
            </h1>
            <p className="mt-2 max-w-lg text-xs leading-5 text-slate-300 sm:text-sm sm:leading-6">
              Track, monitor and review your buy and sell activity with a clear view of verified order details.
            </p>
          </div>
          <div className="hidden h-28 w-28 shrink-0 items-center justify-center rounded-[28px] border border-sky-300/50 bg-gradient-to-br from-sky-400/25 to-blue-600/20 text-sky-100 shadow-[0_0_40px_rgba(24,200,255,.30)] sm:flex">
            <CandlestickChart size={58} strokeWidth={1.35} />
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4">
        {stats.map((item, index) => <MetricCard key={item.label} {...item} delay={index * .05} />)}
      </section>

      {/* Quick actions */}
      <section className={`${panel} p-4 sm:p-5`}>
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[.2em] text-amber-300">Fast access</p>
            <h2 className="mt-1 text-base font-extrabold text-white sm:text-lg">Quick Actions</h2>
          </div>
          <Sparkles size={19} className="text-amber-300" />
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <ActionLink to="/markets" icon={CandlestickChart} label="Explore Markets" detail="Find an instrument" tone="green" />
          <ActionLink to="/wallet/add-money" icon={ArrowDownToLine} label="Deposit" detail="Add funds to wallet" tone="blue" />
          <ActionLink to="/wallet/withdraw" icon={ArrowUpFromLine} label="Withdraw" detail="Withdrawal options" tone="violet" />
          <a href="#order-history" className={`${actionBase} border-amber-400/25 bg-amber-500/10 text-amber-200 hover:bg-amber-500/15`}>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-current/20 bg-black/10"><History size={21} /></span>
            <span className="min-w-0 flex-1"><span className="block truncate text-xs font-extrabold">Order History</span><span className="mt-1 block truncate text-[9px] opacity-70">Review your activity</span></span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      {/* Order history */}
      <section id="order-history" className={`${panel} scroll-mt-24 overflow-hidden`}>
        <div className="border-b border-white/[.08] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-400/25 bg-sky-500/10 text-sky-300"><ClipboardList size={22} /></span>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[.18em] text-sky-300">Transaction records</p>
                <h2 className="mt-1 text-lg font-extrabold text-white">Order History</h2>
                <p className="mt-0.5 text-[10px] text-slate-400">Your verified trading activity</p>
              </div>
            </div>
            <span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-2 text-[9px] font-bold text-amber-300">Broker connection pending</span>
          </div>
          <div className="relative mt-5">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} type="search" placeholder="Search order or instrument..." aria-label="Search orders" className="h-12 w-full rounded-xl border border-white/10 bg-[#071426]/80 pl-11 pr-4 text-xs text-white outline-none placeholder:text-slate-500 focus:border-sky-400/50 focus:ring-2 focus:ring-sky-400/10" />
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {filters.map((filter) => {
              const active = activeFilter === filter;
              return <button key={filter} type="button" aria-pressed={active} onClick={() => setActiveFilter(filter)} className={`min-h-9 shrink-0 rounded-xl border px-3.5 text-[10px] font-bold transition ${active ? "border-sky-300/50 bg-sky-500/15 text-sky-200 shadow-[0_0_18px_rgba(14,165,233,.1)]" : "border-white/[.08] bg-white/[.03] text-slate-400 hover:border-sky-300/30"}`}>{filter}</button>;
            })}
          </div>
        </div>

        <div className="p-3 sm:p-5">
          <div className="overflow-hidden rounded-2xl border border-white/[.07] bg-[#071426]/55">
            <div className="hidden grid-cols-5 gap-3 border-b border-white/[.07] bg-white/[.025] px-4 py-3 text-[9px] font-bold uppercase tracking-wider text-slate-500 md:grid">
              <span>Order Type</span><span>Instrument</span><span>Quantity</span><span>Order Value</span><span>Status</span>
            </div>
            {filteredOrders.length ? (
              <div className="divide-y divide-white/[.07]">
                {filteredOrders.map((order) => {
                  const buy = order.type === "Buy";
                  return <div key={order.id} className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 md:grid-cols-5 md:items-center">
                    <span className={`flex items-center gap-2 text-xs font-bold ${buy ? "text-emerald-300" : "text-rose-300"}`}>{buy ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}{order.type}</span>
                    <span className="text-xs font-semibold text-white">{order.symbol}</span>
                    <span className="text-xs text-slate-300">{order.quantity}</span>
                    <span className="text-xs text-slate-300">{order.value}</span>
                    <span className="w-fit rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[9px] font-bold text-emerald-300">{order.status}</span>
                  </div>;
                })}
              </div>
            ) : (
              <div className="flex min-h-[250px] flex-col items-center justify-center px-5 py-10 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-300/25 bg-sky-400/10 text-sky-300 shadow-[0_0_28px_rgba(14,165,233,.1)]"><ClipboardList size={30} /></span>
                <h3 className="mt-5 text-sm font-extrabold text-white">{search || activeFilter !== "All Orders" ? "No matching orders" : "Your order history will appear here"}</h3>
                <p className="mt-2 max-w-sm text-[10px] leading-5 text-slate-400">
                  {search || activeFilter !== "All Orders" ? "Try another search or clear the selected filter." : "No verified broker orders are available yet. We will show real records here after an authorized broker connection is configured."}
                </p>
                {(search || activeFilter !== "All Orders") && <button type="button" onClick={() => { setSearch(""); setActiveFilter("All Orders"); }} className="mt-4 inline-flex items-center gap-2 rounded-xl border border-sky-300/25 bg-sky-500/10 px-4 py-2.5 text-[10px] font-bold text-sky-200"><RefreshCw size={13} />Clear filters</button>}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Trust and support */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className={`${panel} flex items-center gap-3 p-4`}>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300"><ShieldCheck size={23} /></span>
          <div className="min-w-0"><h3 className="text-xs font-extrabold text-emerald-300">Secure & Reliable</h3><p className="mt-1 text-[10px] leading-4 text-slate-400">Verified backend records. No fabricated trades.</p></div>
          <LockKeyhole size={17} className="ml-auto shrink-0 text-slate-500" />
        </div>
        <Link to="/profile" className={`${panel} flex items-center gap-3 p-4 transition hover:border-sky-300/30`}>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-300"><Headphones size={23} /></span>
          <div className="min-w-0 flex-1"><h3 className="text-xs font-extrabold text-sky-200">Need Help?</h3><p className="mt-1 text-[10px] leading-4 text-slate-400">Visit your account and support options.</p></div>
          <ArrowUpRight size={17} className="text-sky-300" />
        </Link>
      </section>

      <p className="flex items-center justify-center gap-2 text-center text-[9px] text-slate-500"><CalendarDays size={12} /> SPL TradeX Pro · Authorized broker integration pending</p>
    </div>
  );
}
