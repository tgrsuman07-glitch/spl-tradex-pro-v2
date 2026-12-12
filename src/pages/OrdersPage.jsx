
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
  Filter,
  Activity,
  CandlestickChart,
  Wallet,
  History,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading.jsx";

const filters = ["All Orders", "Buy", "Sell", "Pending", "Executed"];

const panelClass =
  "min-w-0 rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

export default function OrdersPage() {
  const [activeFilter, setActiveFilter] = useState("All Orders");
  const [search, setSearch] = useState("");

  // Orders will be loaded from verified backend records.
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

  return (
    <div className="min-w-0 space-y-7 pb-6 sm:space-y-9">

      {/* Header */}
      <SectionHeading
        eyebrow="Trading command center"
        title="My Orders"
        description="Monitor order history, execution status and trading activity."
        action={
          <Link
            to="/markets"
            className="inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-xl border border-tradex-electric/25 bg-tradex-blue/10 px-4 py-3 text-xs font-bold text-tradex-electric transition hover:bg-tradex-blue/20 sm:text-sm"
          >
            <CandlestickChart size={17} />
            Explore Markets
          </Link>
        }
      />

      {/* Order Summary */}
      <section className="relative isolate min-w-0 overflow-hidden rounded-3xl border border-tradex-electric/25 bg-gradient-to-br from-[#0B2850] via-[#071A35] to-[#061226] p-5 shadow-blue-glow sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-16 -z-10 h-48 w-48 rounded-full bg-tradex-blue/20 blur-3xl"
        />

        <div className="relative flex min-w-0 flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-tradex-electric">
              <ClipboardList size={19} />
              <span className="text-xs font-bold uppercase tracking-wider">
                Order management
              </span>
            </div>

            <h2 className="mt-3 break-words text-2xl font-black text-white sm:text-3xl">
              Your Trading Activity
            </h2>

            <p className="mt-2 max-w-xl text-xs leading-6 text-tradex-secondary sm:text-sm">
              Your verified buy and sell orders will be displayed
              here after secure broker integration.
            </p>
          </div>

          <div className="flex h-16 w-16 shrink-0 items-center justify-center self-start rounded-2xl border border-tradex-electric/25 bg-tradex-blue/15 text-tradex-electric sm:h-20 sm:w-20 sm:self-auto">
            <Activity size={34} />
          </div>
        </div>

        <div className="relative mt-6 rounded-2xl border border-tradex-warning/20 bg-tradex-warning/5 p-4">
          <div className="flex min-w-0 items-center gap-3">
            <Clock3
              size={20}
              className="shrink-0 text-tradex-warning"
            />

            <div className="min-w-0">
              <p className="text-xs font-bold text-white">
                Broker connection pending
              </p>

              <p className="mt-1 text-[10px] leading-5 text-tradex-secondary sm:text-xs">
                Real order placement and execution are not enabled yet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        {[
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
        ].map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`${panelClass} p-4 sm:p-5`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-tradex-border bg-tradex-elevated">
                <Icon size={21} className={item.color} />
              </div>

              <p className="mt-4 text-xs font-semibold text-tradex-secondary">
                {item.label}
              </p>

              <h3 className="mt-2 break-words text-lg font-black text-white sm:text-xl">
                {item.value}
              </h3>

              <p className="mt-2 text-[10px] leading-5 text-tradex-muted">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </section>

      {/* Order History */}
      <section className={`${panelClass} min-w-0 overflow-hidden p-4 sm:p-6`}>
        <div className="flex min-w-0 flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-electric sm:text-xs">
              Transaction records
            </p>

            <h2 className="mt-1 text-lg font-extrabold text-white sm:text-xl">
              Order History
            </h2>

            <p className="mt-1 text-xs text-tradex-secondary">
              Your verified trading activity.
            </p>
          </div>

          <span className="w-fit rounded-full border border-tradex-warning/20 bg-tradex-warning/10 px-3 py-2 text-[10px] font-bold text-tradex-warning">
            Data connection pending
          </span>
        </div>

        {/* Search */}
        <div className="relative mt-5 min-w-0">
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
            className="h-12 w-full rounded-2xl border border-tradex-border bg-tradex-elevated pl-11 pr-4 text-sm text-white outline-none placeholder:text-tradex-muted transition focus:border-tradex-electric focus:ring-2 focus:ring-tradex-electric/15"
          />
        </div>

        {/* Filters */}
        <div className="mt-4 flex min-w-0 gap-2 overflow-x-auto pb-2">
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
                    ? "border-tradex-green/30 bg-tradex-green text-[#03110A] shadow-green-glow"
                    : "border-tradex-border bg-tradex-elevated text-tradex-secondary hover:border-tradex-electric/40 hover:text-white"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Table */}
        <div className="mt-5 min-w-0 overflow-hidden rounded-2xl border border-tradex-border/80">
          <div className="hidden grid-cols-5 gap-3 border-b border-tradex-border bg-tradex-elevated px-4 py-4 text-[10px] font-bold uppercase tracking-wider text-tradex-muted md:grid">
            <span>Order Type</span>
            <span>Instrument</span>
            <span>Quantity</span>
            <span>Order Value</span>
            <span>Status</span>
          </div>

          {filteredOrders.length > 0 ? (
            <div className="divide-y divide-tradex-border/70">
              {filteredOrders.map((order) => {
                const isBuy = order.type === "Buy";

                return (
                  <div
                    key={order.id}
                    className="grid min-w-0 grid-cols-1 gap-3 bg-tradex-card p-4 transition hover:bg-tradex-elevated/50 sm:grid-cols-2 md:grid-cols-5 md:items-center"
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

                      <span className="text-xs font-bold text-white">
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
            <div className="flex min-w-0 flex-col items-center px-5 py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
                <ClipboardList size={32} />
              </div>

              <h3 className="mt-4 font-extrabold text-white">
                No order records available
              </h3>

              <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-tradex-secondary">
                {search || activeFilter !== "All Orders"
                  ? "No orders match your current search or filter."
                  : "Orders will appear here after secure account and authorized broker integration."}
              </p>

              {(search || activeFilter !== "All Orders") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveFilter("All Orders");
                  }}
                  className="mt-4 rounded-xl border border-tradex-electric/25 bg-tradex-blue/10 px-4 py-2.5 text-xs font-bold text-tradex-electric hover:bg-tradex-blue/20"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Buy and Sell */}
      <section className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        <div className={`${panelClass} p-5`}>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-tradex-success/20 bg-tradex-success/10 text-tradex-success">
              <ArrowUpRight size={22} />
            </div>

            <h3 className="font-extrabold text-white">
              Buy Orders
            </h3>
          </div>

          <p className="mt-3 text-xs leading-6 text-tradex-secondary">
            Buy order details, quantity, order value and execution
            status will appear after authorized broker connection.
          </p>
        </div>

        <div className={`${panelClass} p-5`}>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-tradex-danger/20 bg-tradex-danger/10 text-tradex-danger">
              <ArrowDownRight size={22} />
            </div>

            <h3 className="font-extrabold text-white">
              Sell Orders
            </h3>
          </div>

          <p className="mt-3 text-xs leading-6 text-tradex-secondary">
            Sell order details, quantity, order value and execution
            status will appear after authorized broker connection.
          </p>
        </div>
      </section>

      {/* Quick Links */}
      <section className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
        <Link
          to="/markets"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-tradex-green/30 bg-tradex-green px-4 py-3 text-xs font-bold text-[#03110A] shadow-green-glow transition hover:bg-[#55FF35]"
        >
          <CandlestickChart size={17} />
          Explore Markets
        </Link>

        <Link
          to="/wallet"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-tradex-electric/25 bg-tradex-blue/10 px-4 py-3 text-xs font-bold text-tradex-electric transition hover:bg-tradex-blue/20"
        >
          <Wallet size={17} />
          Open Wallet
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
            Order Execution Security
          </h3>
        </div>

        <p className="mt-3 text-xs leading-6 text-tradex-secondary sm:text-sm">
          Every real order must be validated, authorized and executed
          through a legally authorized broker. Order status and
          transaction records must be verified by the secure backend.
          This interface does not currently place real trades.
        </p>
      </section>

      <p className="text-center text-[10px] leading-5 text-tradex-muted sm:text-xs">
        SPL TradeX Pro · Authorized broker integration pending.
      </p>
    </div>
  );
}
