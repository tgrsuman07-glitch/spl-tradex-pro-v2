import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserRound,
  ShieldCheck,
  Wallet,
  ArrowDownToLine,
  ArrowUpFromLine,
  LockKeyhole,
  FileText,
  Settings,
  Trash2,
  LogOut,
  ChevronRight,
  CircleUserRound,
  Mail,
  Fingerprint,
  BadgeCheck,
  Headphones,
  Building2,
  AlertTriangle,
  X,
  LoaderCircle,
  Globe,
  Eye,
  KeyRound,
  Activity,
  CreditCard,
} from "lucide-react";

import { useAuth } from "../context/AuthContext.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

const panel =
  "min-w-0 overflow-hidden rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

function ProfileItem({
  icon: Icon,
  title,
  description,
  onClick,
  to,
  badge,
  danger = false,
}) {
  const content = (
    <>
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${
          danger
            ? "border-red-400/20 bg-red-500/10 text-red-400"
            : "border-tradex-border bg-tradex-elevated text-tradex-electric"
        }`}
      >
        <Icon size={20} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="break-words text-sm font-bold text-white">
            {title}
          </h3>

          {badge && (
            <span className="rounded-full border border-tradex-warning/20 bg-tradex-warning/10 px-2 py-0.5 text-[9px] font-bold text-tradex-warning">
              {badge}
            </span>
          )}
        </div>

        <p className="mt-1 break-words text-[11px] leading-5 text-tradex-secondary sm:text-xs">
          {description}
        </p>
      </div>

      <ChevronRight
        size={19}
        className="shrink-0 text-tradex-muted"
      />
    </>
  );

  const className =
    "group flex min-h-[76px] w-full min-w-0 items-center gap-3 py-4 text-left transition hover:bg-white/[0.02] sm:gap-4";

  if (to) {
    return (
      <Link to={to} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={className}
    >
      {content}
    </button>
  );
}

function ProfileGroup({ title, description, children }) {
  return (
    <section className={`${panel} p-4 sm:p-6`}>
      <div className="mb-2">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-electric sm:text-xs">
          Account center
        </p>

        <h2 className="mt-2 text-lg font-extrabold text-white sm:text-xl">
          {title}
        </h2>

        <p className="mt-1 text-xs leading-5 text-tradex-secondary sm:text-sm">
          {description}
        </p>
      </div>

      <div className="divide-y divide-tradex-border/70">
        {children}
      </div>
    </section>
  );
}

export default function ProfilePage() {
  const { user, profile, signOut, loading } = useAuth();
  const navigate = useNavigate();

  const [activeInfo, setActiveInfo] = useState("");
  const [showLogout, setShowLogout] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const fullName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    "TradeX User";

  const email = user?.email || "Email unavailable";

  const accountId =
    profile?.public_user_id ||
    (user?.id ? user.id.slice(0, 8).toUpperCase() : "Pending");

  const createdAt = user?.created_at
    ? new Date(user.created_at).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "Unavailable";

  const accountStatus =
    profile?.account_status === "active"
      ? "Active Account"
      : "Verification Pending";

  const showFeatureInfo = (feature) => {
    setActiveInfo(feature);
  };

  const closeFeatureInfo = () => {
    setActiveInfo("");
  };

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);
    setLogoutError("");

    try {
      await signOut();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
      setLogoutError(
        error?.message || "Logout nahi ho paya. Dobara try karein."
      );
      setLoggingOut(false);
    }
  };

  return (
    <div className="min-w-0 space-y-6 pb-8 sm:space-y-8">
      <SectionHeading
        eyebrow="Personal account"
        title="My Profile"
        description="Manage your identity, security, wallet and account preferences."
      />

      {/* Profile Hero */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="relative isolate min-w-0 overflow-hidden rounded-3xl border border-tradex-electric/25 bg-gradient-to-br from-[#0B2850] via-[#071A35] to-[#061226] p-5 shadow-blue-glow sm:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 -z-10 h-52 w-52 rounded-full bg-tradex-blue/20 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 left-1/4 -z-10 h-44 w-44 rounded-full bg-tradex-green/10 blur-3xl"
        />

        <div className="relative flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-tradex-electric/30 bg-tradex-blue/15 text-tradex-electric shadow-blue-glow">
            <CircleUserRound size={44} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-tradex-electric sm:text-xs">
              SPL TradeX Pro Member
            </p>

            <h2 className="mt-2 break-words text-xl font-black text-white sm:text-2xl">
              {loading ? "Loading profile..." : fullName}
            </h2>

            <div className="mt-2 flex min-w-0 items-center gap-2 text-xs text-tradex-secondary sm:text-sm">
              <Mail size={14} className="shrink-0" />
              <span className="break-all">{email}</span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-tradex-success/25 bg-tradex-success/10 px-3 py-1.5 text-[10px] font-bold text-tradex-success">
                <span className="h-1.5 w-1.5 rounded-full bg-tradex-success" />
                {accountStatus}
              </span>

              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-bold text-slate-300">
                ID: {accountId}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-tradex-secondary">
              Member Since
            </p>
            <p className="mt-2 text-sm font-extrabold text-white">
              {createdAt}
            </p>
            <p className="mt-1 text-[10px] text-tradex-secondary">
              Secure account
            </p>
          </div>
        </div>
      </motion.section>

      {/* Quick Actions */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Link
          to="/wallet"
          className="group rounded-2xl border border-tradex-electric/20 bg-tradex-card p-4 transition hover:border-tradex-electric/50 hover:bg-tradex-blue/10"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-tradex-blue/15 text-tradex-electric">
            <Wallet size={22} />
          </div>
          <p className="mt-3 text-sm font-extrabold text-white">
            Wallet
          </p>
          <p className="mt-1 text-[10px] text-tradex-secondary">
            Balance & activity
          </p>
        </Link>

        <Link
          to="/wallet"
          className="group rounded-2xl border border-tradex-border bg-tradex-card p-4 transition hover:border-tradex-electric/50"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-tradex-green/10 text-tradex-success">
            <ArrowDownToLine size={22} />
          </div>
          <p className="mt-3 text-sm font-extrabold text-white">
            Add Money
          </p>
          <p className="mt-1 text-[10px] text-tradex-secondary">
            Deposit center
          </p>
        </Link>

        <Link
          to="/wallet"
          className="group rounded-2xl border border-tradex-border bg-tradex-card p-4 transition hover:border-tradex-electric/50"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-tradex-blue/10 text-tradex-electric">
            <ArrowUpFromLine size={22} />
          </div>
          <p className="mt-3 text-sm font-extrabold text-white">
            Withdraw
          </p>
          <p className="mt-1 text-[10px] text-tradex-secondary">
            Payout center
          </p>
        </Link>

        <button
          type="button"
          onClick={() => showFeatureInfo("KYC Verification")}
          className="rounded-2xl border border-tradex-border bg-tradex-card p-4 text-left transition hover:border-tradex-electric/50"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-tradex-warning/10 text-tradex-warning">
            <Fingerprint size={22} />
          </div>
          <p className="mt-3 text-sm font-extrabold text-white">
            KYC
          </p>
          <p className="mt-1 text-[10px] text-tradex-secondary">
            Identity verification
          </p>
        </button>
      </section>

      {/* Personal Information */}
      <ProfileGroup
        title="Personal Information"
        description="Your registered identity and contact information."
      >
        <ProfileItem
          icon={UserRound}
          title="Personal Information"
          description="View your registered name and account details."
          onClick={() => showFeatureInfo("Personal Information")}
        />

        <ProfileItem
          icon={Mail}
          title="Email Address"
          description={email}
          onClick={() => showFeatureInfo("Email Address")}
        />

        <ProfileItem
          icon={BadgeCheck}
          title="KYC Verification"
          description="Identity verification and document status."
          badge="Setup pending"
          onClick={() => showFeatureInfo("KYC Verification")}
        />
      </ProfileGroup>

      {/* Wallet */}
      <ProfileGroup
        title="Wallet & Payments"
        description="Manage deposits, withdrawals and payment activity."
      >
        <ProfileItem
          icon={Wallet}
          title="My Wallet"
          description="View wallet balance and transaction history."
          to="/wallet"
        />

        <ProfileItem
          icon={ArrowDownToLine}
          title="Add Money"
          description="Deposit funds through an authorized payment provider."
          to="/wallet"
        />

        <ProfileItem
          icon={ArrowUpFromLine}
          title="Withdrawal"
          description="Manage payout requests and withdrawal history."
          to="/wallet"
        />

        <ProfileItem
          icon={CreditCard}
          title="Payment Methods"
          description="Manage your payment and payout methods."
          badge="Setup pending"
          onClick={() => showFeatureInfo("Payment Methods")}
        />
      </ProfileGroup>

      {/* Security */}
      <ProfileGroup
        title="Security Center"
        description="Protect your account and login information."
      >
        <ProfileItem
          icon={ShieldCheck}
          title="Security Overview"
          description="Account protection and security status."
          onClick={() => showFeatureInfo("Security Overview")}
        />

        <ProfileItem
          icon={KeyRound}
          title="Password & Login"
          description="Password management and login protection."
          onClick={() => showFeatureInfo("Password & Login")}
        />

        <ProfileItem
          icon={LockKeyhole}
          title="Privacy & Access"
          description="Understand how your account information is protected."
          onClick={() => showFeatureInfo("Privacy & Access")}
        />

        <ProfileItem
          icon={Activity}
          title="Account Activity"
          description="Login history and security activity."
          badge="Setup pending"
          onClick={() => showFeatureInfo("Account Activity")}
        />
      </ProfileGroup>

      {/* Legal */}
      <ProfileGroup
        title="Legal & Policies"
        description="Read the platform's legal information and policies."
      >
        <ProfileItem
          icon={FileText}
          title="Terms & Conditions"
          description="Platform terms, conditions and user responsibilities."
          onClick={() => showFeatureInfo("Terms & Conditions")}
        />

        <ProfileItem
          icon={Globe}
          title="Privacy Policy"
          description="How account and personal information is handled."
          onClick={() => showFeatureInfo("Privacy Policy")}
        />

        <ProfileItem
          icon={Eye}
          title="Risk Disclosure"
          description="Understand the risks associated with trading."
          onClick={() => showFeatureInfo("Risk Disclosure")}
        />
      </ProfileGroup>

      {/* Settings */}
      <ProfileGroup
        title="Settings"
        description="Manage preferences and account-level options."
      >
        <ProfileItem
          icon={Settings}
          title="Account Settings"
          description="Open your account preferences."
          to="/settings"
        />

        <ProfileItem
          icon={Trash2}
          title="Delete Account"
          description="Review the account deletion process and requirements."
          badge="Protected action"
          onClick={() => showFeatureInfo("Delete Account")}
          danger
        />
      </ProfileGroup>

      {/* Partner Login */}
      <section className="rounded-2xl border border-tradex-electric/25 bg-gradient-to-r from-[#0B2850] to-[#071A35] p-4 shadow-blue-glow sm:rounded-3xl sm:p-5">
        <button
          type="button"
          onClick={() => showFeatureInfo("Partner Login")}
          className="flex w-full min-w-0 items-center gap-3 text-left"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-tradex-electric/25 bg-tradex-blue/15 text-tradex-electric">
            <Building2 size={23} />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-extrabold text-white">
              Partner Login
            </h3>
            <p className="mt-1 text-xs leading-5 text-tradex-secondary">
              Access the dedicated partner portal.
            </p>
          </div>

          <ChevronRight
            size={20}
            className="shrink-0 text-tradex-electric"
          />
        </button>
      </section>

      {/* Logout */}
      <section className="rounded-2xl border border-red-400/20 bg-red-500/[0.04] p-4 sm:rounded-3xl sm:p-5">
        <button
          type="button"
          onClick={() => {
            setLogoutError("");
            setShowLogout(true);
          }}
          className="flex min-h-[58px] w-full items-center gap-3 text-left"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-400/20 bg-red-500/10 text-red-400">
            <LogOut size={21} />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-extrabold text-red-400">
              Logout
            </h3>
            <p className="mt-1 text-xs text-tradex-secondary">
              Securely sign out from your account.
            </p>
          </div>

          <ChevronRight
            size={19}
            className="shrink-0 text-red-400"
          />
        </button>
      </section>

      {/* Support */}
      <section className={`${panel} flex items-center gap-3 p-4`}>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-tradex-blue/10 text-tradex-electric">
          <Headphones size={21} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-extrabold text-white">
            Need Help?
          </h3>
          <p className="mt-1 text-xs text-tradex-secondary">
            Support center integration will be added separately.
          </p>
        </div>
      </section>

      <p className="text-center text-[10px] leading-5 text-tradex-muted">
        SPL TradeX Pro · Secure Account Center
      </p>

      {/* Feature Information Modal */}
      <AnimatePresence>
        {activeInfo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={closeFeatureInfo}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-md rounded-3xl border border-tradex-border bg-[#0B1424] p-5 shadow-2xl sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
                  <ShieldCheck size={22} />
                </div>

                <button
                  type="button"
                  onClick={closeFeatureInfo}
                  aria-label="Close"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-slate-400 hover:bg-white/5"
                >
                  <X size={18} />
                </button>
              </div>

              <h3 className="mt-5 text-lg font-extrabold text-white">
                {activeInfo}
              </h3>

              <p className="mt-3 text-sm leading-6 text-tradex-secondary">
                Ye feature abhi secure backend aur dedicated page
                integration ke liye pending hai. Is feature ko
                activate karne se pehle proper verification aur
                security controls add kiye jayenge.
              </p>

              <div className="mt-5 rounded-2xl border border-tradex-warning/20 bg-tradex-warning/5 p-3">
                <p className="text-xs leading-5 text-tradex-warning">
                  Feature abhi active nahi hai. Aapka account data
                  is action se change nahi hoga.
                </p>
              </div>

              <button
                type="button"
                onClick={closeFeatureInfo}
                className="mt-5 h-12 w-full rounded-xl bg-tradex-blue text-sm font-extrabold text-white transition hover:bg-blue-600"
              >
                Understood
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => {
              if (!loggingOut) setShowLogout(false);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.96 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-sm rounded-3xl border border-red-400/20 bg-[#0B1424] p-5 shadow-2xl sm:p-6"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-red-400/20 bg-red-500/10 text-red-400">
                <AlertTriangle size={30} />
              </div>

              <h3 className="mt-5 text-center text-xl font-black text-white">
                Confirm Logout
              </h3>

              <p className="mt-3 text-center text-sm leading-6 text-tradex-secondary">
                Kya aap sach mein apne SPL TradeX Pro account
                se logout karna chahte hain?
              </p>

              {logoutError && (
                <p className="mt-4 rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-xs leading-5 text-red-400">
                  {logoutError}
                </p>
              )}

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={loggingOut}
                  onClick={() => setShowLogout(false)}
                  className="flex h-12 items-center justify-center rounded-xl border border-tradex-border bg-tradex-elevated text-sm font-bold text-white transition hover:bg-white/10 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  disabled={loggingOut}
                  onClick={handleLogout}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl bg-red-500 text-sm font-extrabold text-white transition hover:bg-red-600 disabled:opacity-60"
                >
                  {loggingOut ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" />
                      Logging out
                    </>
                  ) : (
                    <>
                      <LogOut size={17} />
                      Yes, Logout
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
