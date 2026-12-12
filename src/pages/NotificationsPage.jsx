
import React, { useState } from "react";
import {
  Bell,
  ShieldCheck,
  TrendingUp,
  Wallet,
  CheckCheck,
  Clock3,
  Info,
} from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";

const initialNotifications = [
  {
    id: 1,
    title: "Welcome to SPL TradeX Pro",
    message: "Your platform notification center is ready.",
    category: "General",
    icon: Info,
    time: "Platform message",
    read: false,
  },
  {
    id: 2,
    title: "Market Alerts",
    message: "Verified market alerts will appear here after data integration.",
    category: "Markets",
    icon: TrendingUp,
    time: "Awaiting integration",
    read: false,
  },
  {
    id: 3,
    title: "Wallet Updates",
    message: "Deposit and withdrawal updates will appear here.",
    category: "Wallet",
    icon: Wallet,
    time: "Awaiting integration",
    read: false,
  },
  {
    id: 4,
    title: "Security Notifications",
    message: "Important account security alerts will be displayed here.",
    category: "Security",
    icon: ShieldCheck,
    time: "Awaiting integration",
    read: false,
  },
];

const filters = ["All", "General", "Markets", "Wallet", "Security"];

const panelClass =
  "min-w-0 rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredNotifications = notifications.filter((item) => {
    return activeFilter === "All" || item.category === activeFilter;
  });

  function markAllRead() {
    setNotifications((current) =>
      current.map((item) => ({ ...item, read: true }))
    );
  }

  function markRead(id) {
    setNotifications((current) =>
      current.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  }

  const unreadCount = notifications.filter((item) => !item.read).length;

  return (
    <div className="min-w-0 space-y-7 pb-6 sm:space-y-9">
      <SectionHeading
        eyebrow="Updates and alerts"
        title="Notifications"
        description="Stay informed about your account and platform activity."
      />

      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${panelClass} relative isolate overflow-hidden p-5 sm:p-7`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-16 -z-10 h-44 w-44 rounded-full bg-tradex-blue/20 blur-3xl"
        />

        <div className="relative flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-tradex-electric/25 bg-tradex-blue/10 text-tradex-electric">
              <Bell size={24} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold text-tradex-secondary">
                Unread notifications
              </p>

              <h2 className="mt-1 text-3xl font-black tabular-nums text-white">
                {unreadCount}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={markAllRead}
            disabled={unreadCount === 0}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-tradex-green/30 bg-tradex-green px-4 py-3 text-xs font-bold text-[#03110A] shadow-green-glow transition hover:bg-[#55FF35] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
          >
            <CheckCheck size={16} />
            Mark all as read
          </button>
        </div>
      </motion.section>

      <section className="min-w-0">
        <div className="mb-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-electric">
            Notification categories
          </p>
        </div>

        <div className="flex min-w-0 gap-2 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`min-h-10 shrink-0 rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
                activeFilter === filter
                  ? "border-tradex-green/30 bg-tradex-green text-[#03110A] shadow-green-glow"
                  : "border-tradex-border bg-tradex-elevated text-tradex-secondary hover:border-tradex-electric/40 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      <section className="min-w-0 space-y-3">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04, duration: 0.25 }}
                className={`flex min-w-0 flex-col gap-3 rounded-2xl border p-4 transition sm:flex-row sm:items-start sm:gap-4 sm:rounded-3xl sm:p-5 ${
                  item.read
                    ? "border-tradex-border/70 bg-tradex-card"
                    : "border-tradex-electric/25 bg-tradex-blue/5 shadow-blue-glow"
                }`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-tradex-border bg-tradex-elevated text-tradex-electric">
                  <Icon size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <h3 className="break-words text-sm font-extrabold text-white">
                      {item.title}
                    </h3>

                    {!item.read && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-tradex-electric shadow-blue-glow" />
                    )}

                    {!item.read && (
                      <span className="rounded-full border border-tradex-electric/20 bg-tradex-blue/10 px-2 py-1 text-[9px] font-bold text-tradex-electric">
                        NEW
                      </span>
                    )}
                  </div>

                  <p className="mt-2 break-words text-xs leading-6 text-tradex-secondary sm:text-sm">
                    {item.message}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-3 text-[10px] text-tradex-muted sm:text-xs">
                    <span className="inline-flex items-center gap-1">
                      <Clock3 size={13} />
                      {item.time}
                    </span>

                    <span className="rounded-full border border-tradex-border bg-tradex-elevated px-2.5 py-1">
                      {item.category}
                    </span>
                  </div>
                </div>

                {!item.read && (
                  <button
                    type="button"
                    onClick={() => markRead(item.id)}
                    className="min-h-10 shrink-0 self-start rounded-xl border border-tradex-electric/25 bg-tradex-blue/10 px-3 py-2 text-xs font-bold text-tradex-electric transition hover:bg-tradex-blue/20 sm:self-center"
                  >
                    Mark read
                  </button>
                )}
              </motion.article>
            );
          })
        ) : (
          <div className={`${panelClass} px-5 py-12 text-center`}>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
              <Bell size={30} />
            </div>

            <h3 className="mt-4 font-bold text-white">
              No notifications found
            </h3>

            <p className="mt-2 text-xs text-tradex-secondary">
              Try selecting another category.
            </p>
          </div>
        )}
      </section>

      <section className="min-w-0 rounded-2xl border border-tradex-success/20 bg-tradex-success/5 p-4 sm:rounded-3xl sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-success/20 bg-tradex-success/10 text-tradex-success">
            <ShieldCheck size={21} />
          </div>

          <h3 className="font-extrabold text-white">
            Notification Privacy
          </h3>
        </div>

        <p className="mt-3 text-xs leading-6 text-tradex-secondary sm:text-sm">
          This is a local interface preview. Real notifications
          must be loaded from authenticated backend records
          with user-specific access permissions.
        </p>
      </section>

      <p className="text-center text-[10px] leading-5 text-tradex-muted">
        SPL TradeX Pro · Secure notification center
      </p>
    </div>
  );
}
