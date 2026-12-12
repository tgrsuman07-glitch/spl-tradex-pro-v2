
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
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Updates and alerts"
        title="Notifications"
        description="Stay informed about your account and platform activity."
      />

      <section className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <Bell size={24} />
          </div>

          <div>
            <p className="text-sm font-medium text-slate-500">
              Unread notifications
            </p>
            <h2 className="mt-1 text-2xl font-black text-slate-900">
              {unreadCount}
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={markAllRead}
          disabled={unreadCount === 0}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-xs font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CheckCheck size={16} />
          Mark all as read
        </button>
      </section>

      <section className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={`rounded-xl px-4 py-2.5 text-xs font-bold transition ${
              activeFilter === filter
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            {filter}
          </button>
        ))}
      </section>

      <section className="space-y-3">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`flex gap-4 rounded-3xl border p-5 transition ${
                  item.read
                    ? "border-slate-200 bg-white"
                    : "border-blue-100 bg-blue-50/40"
                }`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
                  <Icon size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {item.title}
                    </h3>

                    {!item.read && (
                      <span className="h-2 w-2 rounded-full bg-blue-600" />
                    )}
                  </div>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.message}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Clock3 size={13} />
                      {item.time}
                    </span>
                    <span>{item.category}</span>
                  </div>
                </div>

                {!item.read && (
                  <button
                    type="button"
                    onClick={() => markRead(item.id)}
                    className="shrink-0 self-center rounded-xl px-3 py-2 text-xs font-bold text-blue-600 transition hover:bg-blue-100"
                  >
                    Mark read
                  </button>
                )}
              </motion.article>
            );
          })
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-200 bg-white px-5 py-12 text-center">
            <Bell size={30} className="mx-auto text-slate-300" />
            <h3 className="mt-4 font-bold text-slate-800">
              No notifications found
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Try selecting another category.
            </p>
          </div>
        )}
      </section>

      <section className="rounded-3xl border border-emerald-100 bg-emerald-50/70 p-5">
        <div className="flex items-center gap-3">
          <ShieldCheck size={21} className="text-emerald-700" />
          <h3 className="font-bold text-emerald-900">
            Notification Privacy
          </h3>
        </div>

        <p className="mt-2 text-sm leading-6 text-emerald-800/80">
          This is a local interface preview. Real notifications
          must be loaded from authenticated backend records
          with user-specific access permissions.
        </p>
      </section>
    </div>
  );
}
