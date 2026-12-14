
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ClipboardList,
  ArrowUpRight,
  ArrowDownRight,
  Clock3,
  ShieldCheck,
  Search,
  Activity,
  CandlestickChart,
  Wallet,
  History,
  Filter,
  LockKeyhole,
  RefreshCw,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading.jsx";

const filters = [
  "All Orders",
  "Buy",
  "Sell",
  "Pending",
  "Executed",
];

const panelClass =
  "min-w-0 rounded-2xl border border-tradex-border bg-tradex-card shadow-premium sm:rounded-3xl";

export default function OrdersPage() {
  const [activeFilter, setActiveFilter] = useState("All Orders");
  const [search, setSearch] = useState("");

  // Verified broker order records will be connected later.
  const orders = [];

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const query = search.trim().toLowerCase();

      const matchesSearch =
        `${order.symbol} ${order.type} ${order.status}`
          .toLowerCase()
          .includes(query);

      const matchesFilter =
        activeFilter === "All Orders" ||
        (activeFilter === "Buy" && order.type === "Buy") ||
        (activeFilter === "Sell" && order.type === "Sell") ||
        (activeFilter === "Pending" && order.status === "Pending") ||
        (activeFilter === "Executed" && order.status === "Executed");

      return matchesSearch && matchesFilter;
    });
  }, [orders, activeFilter, search]);

  const statistics = [
    {
      label: "Total Orders",
      value: "Not available",
      description: "Verified records required",
      icon: ClipboardList,
      color: "text-tradex-electric",
    },
    {
      label: "Pending Orders",
      value: "Not available",
      description: "Broker status required",
      icon: Clock3,
      color: "text-tradex-warning",
    },
    {
      label: "Executed Orders",
      value: "Not available",
      description: "Execution records required",
      icon: ShieldCheck,
      color: "text-tradex-success",
    },
    {
      label: "Cancelled Orders",
      value: "Not available",
      description: "Order history required",
      icon: History,
      color: "text-tradex-danger",
    },
  ];

  return (
    <div className="min-w-0 space-y-7 pb-10 sm:space-y-9">

      <SectionHeading
        eyebrow="Trading command center"
        title="My Orders"
        description="Monitor your buy and sell orders, execution status and trading activity."
        action={
          <Link
            to="/markets"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-tradex-electric/25 bg-tradex-blue/10 px-4 py-3 text-xs font-bold text-tradex-electric transition hover:bg-tradex-blue/20"
          >
            <CandlestickChart size={17} />
            Explore Markets
          </Link>
        }
      />

      {/* Main Order Terminal */}
      <section className="relative isolate overflow-hidden rounded-3xl border border-tradex-electric/25 bg-gradient-to-br from-tradex-card via-tradex-elevated to-tradex-background p-5 shadow-premium sm:p-7">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-tradex-blue/15 blur-3xl"
        />

        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div className="min-w-0">

            <div className="flex items-center gap-2 text-tradex-electric">
              <Activity size={19} />

              <span className="text-[10px] font-bold uppercase tracking-[0.18em] sm:text-xs">
                Order management terminal
              </span>
            </div>

            <h2 className="mt-4 text-2xl font-black tracking-tight text-tradex-text sm:text-3xl">
              Trading Activity
            </h2>

            <p className="mt-3 max-w-xl text-xs leading-6 text-tradex-secondary sm:text-sm">
              View and manage your verified trading records
              after secure authorized broker integration.
            </p>

          </div>

          <div className="flex h-16 w-16 shrink-0 items-center justify-center self-start rounded-2xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric sm:h-20 sm:w-20 sm:self-auto">
            <ClipboardList size={34} />
          </div>

        </div>

        <div className="relative mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">

          <div className="rounded-2xl border border-tradex-warning/20 bg-tradex-warning/5 p-4">

            <div className="flex items-center gap-3">

              <Clock3
                size={20}
                className="text-tradex-warning"
              />

              <div>
                <p className="text-xs font-bold text-tradex-text">
                  Broker connection pending
                </p>

                <p className="mt-1 text-[10px] text-tradex-secondary">
                  Real order execution is not enabled.
                </p>
              </div>

            </div>
          </div>

          <div className="rounded-2xl border border-tradex-border bg-tradex-background/50 p-4">

            <div className="flex items-center gap-3">

              <LockKeyhole
                size={20}
                className="text-tradex-success"
              />

              <div>
                <p className="text-xs font-bold text-tradex-text">
                  Secure order records
                </p>

                <p className="mt-1 text-[10px] text-tradex-secondary">
                  Verified backend records only.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Order Statistics */}
      <section className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

        {statistics.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`${panelClass} p-4 sm:p-5`}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-tradex-border bg-tradex-elevated">
                <Icon
                  size={21}
                  className={item.color}
                />
              </div>

              <p className="mt-4 text-xs font-semibold text-tradex-secondary">
                {item.label}
              </p>

              <h3 className="mt-2 break-words text-lg font-black text-tradex-text sm:text-xl">
                {item.value}
              </h3>

              <p className="mt-2 text-[10px] text-tradex-muted">
                {item.description}
              </p>
            </motion.div>
          );
        })}

      </section>

      {/* Order History */}
      <section className={`${panelClass} min-w-0 overflow-hidden`}>

        <div className="border-b border-tradex-border p-4 sm:p-6">

          <div className="flex flex-wrap items-center justify-between gap-3">

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-electric">
                Transaction records
              </p>

              <h2 className="mt-1 text-xl font-extrabold text-tradex-text">
                Order History
              </h2>

              <p className="mt-1 text-xs text-tradex-secondary">
                Your verified trading activity.
              </p>
            </div>

            <span className="rounded-full border border-tradex-warning/20 bg-tradex-warning/10 px-3 py-2 text-[10px] font-bold text-tradex-warning">
              Connection pending
            </span>

          </div>

          {/* Search */}
          <div className="relative mt-5">

            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-tradex-muted"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search order or instrument..."
              aria-label="Search orders"
              className="h-12 w-full rounded-xl border border-tradex-border bg-tradex-elevated pl-11 pr-4 text-sm text-tradex-text outline-none placeholder:text-tradex-muted transition focus:border-tradex-electric focus:ring-2 focus:ring-tradex-electric/15"
            />

          </div>

          {/* Filters */}
          <div className="mt-4 flex gap-2 overflow-x-auto pb-2">

            {filters.map((filter) => {
              const isActive = activeFilter === filter;

              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  aria-pressed={isActive}
                  className={`min-h-10 shrink-0 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
                    isActive
                      ? "border-tradex-electric/30 bg-tradex-blue/10 text-tradex-electric"
                      : "border-tradex-border bg-tradex-elevated text-tradex-secondary hover:border-tradex-electric/40"
                  }`}
                >
                  {filter}
                </button>
              );
            })}

          </div>
        </div>

        {/* Table */}
        <div className="p-4 sm:p-6">

          <div className="overflow-hidden rounded-2xl border border-tradex-border">

            <div className="hidden grid-cols-5 gap-3 border-b border-tradex-border bg-tradex-elevated px-4 py-4 text-[10px] font-bold uppercase tracking-wider text-tradex-muted md:grid">
              <span>Order Type</span>
              <span>Instrument</span>
              <span>Quantity</span>
              <span>Order Value</span>
              <span>Status</span>
            </div>

            {filteredOrders.length > 0 ? (

              <div className="divide-y divide-tradex-border">

                {filteredOrders.map((order) => {
                  const isBuy = order.type === "Buy";

                  return (
                    <div
                      key={order.id}
                      className="grid grid-cols-1 gap-3 bg-tradex-card p-4 transition hover:bg-tradex-elevated/50 sm:grid-cols-2 md:grid-cols-5 md:items-center"
                    >

                      <div className="flex items-center gap-2">
                        {isBuy ? (
                          <ArrowUpRight
                            size={17}
                            className="text-tradex-success"
                          />
                        ) : (
                          <ArrowDownRight
                            size={17}
                            className="text-tradex-danger"
                          />
                        )}

                        <span className="text-xs font-bold text-tradex-text">
                          {order.type}
                        </span>
                      </div>

                      <span className="text-xs font-semibold text-tradex-secondary">
                        {order.symbol}
                      </span>

                      <span className="text-xs text-tradex-secondary">
                        {order.quantity}
                      </span>

                      <span className="text-xs text-tradex-secondary">
                        {order.value}
                      </span>

                      <span className="w-fit rounded-full border border-tradex-success/20 bg-tradex-success/10 px-3 py-1.5 text-[10px] font-bold text-tradex-success">
                        {order.status}
                      </span>

                    </div>
                  );
                })}

              </div>

            ) : (

              <div className="flex min-h-[260px] flex-col items-center justify-center px-5 py-12 text-center">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
                  <ClipboardList size={31} />
                </div>

                <h3 className="mt-5 font-extrabold text-tradex-text">
                  No order records available
                </h3>

                <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-tradex-secondary">
                  {search || activeFilter !== "All Orders"
                    ? "No orders match your current search or filter."
                    : "Verified orders will appear here after secure broker integration."}
                </p>

                {(search || activeFilter !== "All Orders") && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setActiveFilter("All Orders");
                    }}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl border border-tradex-electric/25 bg-tradex-blue/10 px-4 py-2.5 text-xs font-bold text-tradex-electric"
                  >
                    <RefreshCw size={14} />
                    Clear filters
                  </button>
                )}

              </div>

            )}

          </div>
        </div>
      </section>

      {/* Buy and Sell */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">

        <div className={`${panelClass} p-5`}>

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-tradex-success/20 bg-tradex-success/10 text-tradex-success">
              <ArrowUpRight size={22} />
            </div>

            <h3 className="font-extrabold text-tradex-text">
              Buy Orders
            </h3>

          </div>

          <p className="mt-4 text-xs leading-6 text-tradex-secondary">
            Buy order details, quantity, order value and execution
            status will appear after authorized broker connection.
          </p>

        </div>

        <div className={`${panelClass} p-5`}>

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-tradex-danger/20 bg-tradex-danger/10 text-tradex-danger">
              <ArrowDownRight size={22} />
            </div>

            <h3 className="font-extrabold text-tradex-text">
              Sell Orders
            </h3>

          </div>

          <p className="mt-4 text-xs leading-6 text-tradex-secondary">
            Sell order details, quantity, order value and execution
            status will appear after authorized broker connection.
          </p>

        </div>

      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">

        <Link
          to="/markets"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-tradex-green/30 bg-tradex-green px-4 py-3 text-xs font-bold text-[#03110A] shadow-green-glow transition hover:brightness-110"
        >
          <CandlestickChart size={17} />
          Explore Markets
          <ArrowUpRight size={16} />
        </Link>

        <Link
          to="/wallet"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-tradex-electric/25 bg-tradex-blue/10 px-4 py-3 text-xs font-bold text-tradex-electric transition hover:bg-tradex-blue/20"
        >
          <Wallet size={17} />
          Open Wallet
          <ArrowUpRight size={16} />
        </Link>

      </section>

      {/* Security */}
      <section className={`${panelClass} p-4 sm:p-5`}>

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-tradex-success/20 bg-tradex-success/10 text-tradex-success">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h3 className="font-extrabold text-tradex-text">
              Order Execution Security
            </h3>

            <p className="mt-1 text-[10px] text-tradex-success">
              Secure execution policy
            </p>
          </div>

          <LockKeyhole
            size={18}
            className="ml-auto text-tradex-muted"
          />

        </div>

        <p className="mt-4 text-xs leading-6 text-tradex-secondary sm:text-sm">
          Every real order must be validated and executed through
          a legally authorized broker. Order status and transaction
          records must be verified by the secure backend.
          This interface does not currently place real trades.
        </p>

      </section>

      <p className="text-center text-[10px] text-tradex-muted">
        SPL TradeX Pro · Authorized broker integration pending.
      </p>

    </div>
  );
}
