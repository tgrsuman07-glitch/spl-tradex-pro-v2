
import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  ShieldCheck,
  TrendingUp,
  Wallet,
  CheckCheck,
  Clock3,
  Info,
  RefreshCw,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";
import { supabase } from "../lib/supabase.js";
import { useAuth } from "../context/AuthContext.jsx";

const filters = ["All", "General", "Markets", "Wallet", "Security"];

const categoryIcons = {
  General: Info,
  Markets: TrendingUp,
  Wallet: Wallet,
  Security: ShieldCheck,
};

const panelClass =
  "min-w-0 rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

function formatNotificationTime(value) {
  if (!value) return "Recently";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Recently";

  return date.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function NotificationsPage() {
  const { user, isAuthenticated } = useAuth();

  const [notifications, setNotifications] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [markingAll, setMarkingAll] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadNotifications = useCallback(async () => {
    if (!user?.id) {
      setNotifications([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    setNotice("");

    try {
      const { data, error: fetchError } = await supabase
        .from("notifications")
        .select("id, title, message, category, is_read, read_at, created_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;

      setNotifications(data || []);
    } catch (err) {
      console.error("Notifications loading failed:", err);
      setError(err.message || "Unable to load notifications.");
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const unreadCount = notifications.filter(
    (item) => !item.is_read
  ).length;

  const filteredNotifications = notifications.filter(
    (item) =>
      activeFilter === "All" ||
      item.category === activeFilter
  );

  async function markRead(id) {
    if (!user?.id || updatingId || markingAll) return;

    setUpdatingId(id);
    setError("");
    setNotice("");

    try {
      const { data, error: updateError } = await supabase
        .from("notifications")
        .update({
          is_read: true,
          read_at: new Date().toISOString(),
        })
        .eq("id", id)
        .eq("user_id", user.id)
        .select("id");

      if (updateError) throw updateError;

      if (!data || data.length === 0) {
        throw new Error("Notification could not be updated.");
      }

      setNotifications((current) =>
        current.map((item) =>
          item.id === id
            ? { ...item, is_read: true }
            : item
        )
      );

      setNotice("Notification marked as read.");
    } catch (err) {
      console.error("Mark notification read failed:", err);
      setError(err.message || "Unable to update notification.");
    } finally {
      setUpdatingId(null);
    }
  }

  async function markAllRead() {
    if (
      !user?.id ||
      unreadCount === 0 ||
      markingAll ||
      updatingId
    ) {
      return;
    }

    setMarkingAll(true);
    setError("");
    setNotice("");

    try {
      const { error: updateError } = await supabase
        .from("notifications")
        .update({
          is_read: true,
          read_at: new Date().toISOString(),
        })
        .eq("user_id", user.id)
        .eq("is_read", false);

      if (updateError) throw updateError;

      setNotifications((current) =>
        current.map((item) => ({
          ...item,
          is_read: true,
          read_at: item.read_at || new Date().toISOString(),
        }))
      );

      setNotice("All notifications marked as read.");
    } catch (err) {
      console.error("Mark all notifications read failed:", err);
      setError(err.message || "Unable to update notifications.");
    } finally {
      setMarkingAll(false);
    }
  }

  if (!isAuthenticated || !user?.id) {
    return (
      <div className={`${panelClass} p-8 text-center`}>
        <ShieldCheck
          size={32}
          className="mx-auto text-tradex-electric"
        />

        <h2 className="mt-4 text-lg font-bold text-tradex-text">
          Sign in required
        </h2>

        <p className="mt-2 text-sm text-tradex-secondary">
          Please sign in to access your personal notifications.
        </p>

        <Link
          to="/login"
          className="mt-5 inline-flex rounded-xl bg-tradex-green px-5 py-3 text-sm font-bold text-[#03110A]"
        >
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-7 pb-6 sm:space-y-9">

      <SectionHeading
        eyebrow="Updates and alerts"
        title="Notifications"
        description="Stay informed about your account and platform activity."
      />

      {/* Summary */}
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

              <h2 className="mt-1 text-3xl font-black tabular-nums text-tradex-text">
                {unreadCount}
              </h2>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={loadNotifications}
              disabled={loading || markingAll}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-tradex-electric/25 bg-tradex-blue/10 px-4 py-3 text-xs font-bold text-tradex-electric transition hover:bg-tradex-blue/20 disabled:opacity-40 sm:w-auto"
            >
              <RefreshCw
                size={15}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={markAllRead}
              disabled={unreadCount === 0 || markingAll || loading}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-tradex-green/30 bg-tradex-green px-4 py-3 text-xs font-bold text-[#03110A] shadow-green-glow transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
            >
              {markingAll ? (
                <LoaderCircle size={16} className="animate-spin" />
              ) : (
                <CheckCheck size={16} />
              )}

              Mark all as read
            </button>
          </div>
        </div>
      </motion.section>

      {/* Feedback */}
      {(error || notice) && (
        <div
          role="status"
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
            error
              ? "border-tradex-warning/30 bg-tradex-warning/5 text-tradex-warning"
              : "border-tradex-success/30 bg-tradex-success/5 text-tradex-success"
          }`}
        >
          {error ? (
            <AlertCircle size={18} />
          ) : (
            <CheckCheck size={18} />
          )}

          <p className="min-w-0 flex-1 break-words">
            {error || notice}
          </p>
        </div>
      )}

      {/* Filters */}
      <section className="min-w-0">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-electric">
          Notification categories
        </p>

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
                  : "border-tradex-border bg-tradex-elevated text-tradex-secondary hover:border-tradex-electric/40 hover:text-tradex-text"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* Notification List */}
      <section className="min-w-0 space-y-3">
        {loading ? (
          <div className={`${panelClass} flex items-center justify-center gap-3 p-10 text-sm text-tradex-secondary`}>
            <LoaderCircle
              size={20}
              className="animate-spin text-tradex-electric"
            />
            Loading your notifications...
          </div>
        ) : error && notifications.length === 0 ? (
          <div className={`${panelClass} p-8 text-center`}>
            <AlertCircle
              size={30}
              className="mx-auto text-tradex-warning"
            />

            <p className="mt-3 text-sm font-bold text-tradex-text">
              Notifications could not be loaded
            </p>

            <button
              type="button"
              onClick={loadNotifications}
              className="mt-4 rounded-xl border border-tradex-electric/30 px-4 py-2 text-xs font-bold text-tradex-electric"
            >
              Try again
            </button>
          </div>
        ) : filteredNotifications.length > 0 ? (
          filteredNotifications.map((item, index) => {
            const Icon = categoryIcons[item.category] || Info;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04, duration: 0.25 }}
                className={`flex min-w-0 flex-col gap-3 rounded-2xl border p-4 transition sm:flex-row sm:items-start sm:gap-4 sm:rounded-3xl sm:p-5 ${
                  item.is_read
                    ? "border-tradex-border/70 bg-tradex-card"
                    : "border-tradex-electric/25 bg-tradex-blue/5 shadow-blue-glow"
                }`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-tradex-border bg-tradex-elevated text-tradex-electric">
                  <Icon size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <h3 className="break-words text-sm font-extrabold text-tradex-text">
                      {item.title}
                    </h3>

                    {!item.is_read && (
                      <>
                        <span className="h-2 w-2 shrink-0 rounded-full bg-tradex-electric shadow-blue-glow" />

                        <span className="rounded-full border border-tradex-electric/20 bg-tradex-blue/10 px-2 py-1 text-[9px] font-bold text-tradex-electric">
                          NEW
                        </span>
                      </>
                    )}
                  </div>

                  <p className="mt-2 break-words text-xs leading-6 text-tradex-secondary sm:text-sm">
                    {item.message}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-3 text-[10px] text-tradex-muted sm:text-xs">
                    <span className="inline-flex items-center gap-1">
                      <Clock3 size={13} />
                      {formatNotificationTime(item.created_at)}
                    </span>

                    <span className="rounded-full border border-tradex-border bg-tradex-elevated px-2.5 py-1">
                      {item.category}
                    </span>
                  </div>
                </div>

                {!item.is_read && (
                  <button
                    type="button"
                    disabled={Boolean(updatingId) || markingAll}
                    onClick={() => markRead(item.id)}
                    className="min-h-10 shrink-0 self-start rounded-xl border border-tradex-electric/25 bg-tradex-blue/10 px-3 py-2 text-xs font-bold text-tradex-electric transition hover:bg-tradex-blue/20 disabled:opacity-50 sm:self-center"
                  >
                    {updatingId === item.id ? (
                      <LoaderCircle size={15} className="animate-spin" />
                    ) : (
                      "Mark read"
                    )}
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

            <h3 className="mt-4 font-bold text-tradex-text">
              {notifications.length === 0
                ? "No notifications yet"
                : "No notifications found"}
            </h3>

            <p className="mt-2 text-xs text-tradex-secondary">
              {notifications.length === 0
                ? "Your real account notifications will appear here."
                : "Try selecting another category."}
            </p>
          </div>
        )}
      </section>

      {/* Privacy */}
      <section className="min-w-0 rounded-2xl border border-tradex-success/20 bg-tradex-success/5 p-4 sm:rounded-3xl sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-success/20 bg-tradex-success/10 text-tradex-success">
            <ShieldCheck size={21} />
          </div>

          <h3 className="font-extrabold text-tradex-text">
            Notification Privacy
          </h3>
        </div>

        <p className="mt-3 text-xs leading-6 text-tradex-secondary sm:text-sm">
          Your notifications are loaded from your authenticated account.
          Row-level security restricts access to your own notification
          records. Notification creation is reserved for trusted backend
          processes.
        </p>
      </section>

      <p className="text-center text-[10px] leading-5 text-tradex-muted">
        SPL TradeX Pro · Secure notification center
      </p>
    </div>
  );
}
