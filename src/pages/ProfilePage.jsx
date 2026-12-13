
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
  Sparkles,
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

      <ChevronRight size={19} className="shrink-0 text-tradex-muted" />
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
    <button type="button" onClick={onClick} className={className}>
      {content}
    </button>
  );
}

function ProfileGroup({ title, description, children }) {
  return (
    <section className={`${panel} p-4 sm:p-6`}>
      <div className="mb-2">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-electric sm:text-xs">
          Account Center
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

function QuickAction({ icon: Icon, title, subtitle, to, tone }) {
  return (
    <Link
      to={to}
      className="group relative min-w-0 overflow-hidden rounded-2xl border border-tradex-border/80 bg-gradient-to-br from-tradex-card to-tradex-elevated p-4 shadow-premium transition duration-200 hover:-translate-y-1 hover:border-tradex-electric/50 hover:shadow-blue-glow sm:rounded-3xl sm:p-5"
    >
      <div
        className={`absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl transition group-hover:opacity-100 ${tone.glow}`}
      />

      <div
        className={`relative flex h-12 w-12 items-center justify-center rounded-2xl border ${tone.box}`}
      >
        <Icon size={23} />
      </div>

      <h3 className="relative mt-4 text-sm font-extrabold text-white sm:text-base">
        {title}
      </h3>

      <p className="relative mt-1 text-[10px] leading-5 text-tradex-secondary sm:text-xs">
        {subtitle}
      </p>

      <div className="relative mt-3 flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-wider text-tradex-muted">
          Open
        </span>
        <ChevronRight
          size={17}
          className="text-tradex-muted transition group-hover:translate-x-1 group-hover:text-tradex-electric"
        />
      </div>
    </Link>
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

  const showFeatureInfo = (feature) => setActiveInfo(feature);
  const closeFeatureInfo = () => setActiveInfo("");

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
        error?.message || "Unable to log out. Please try again."
      );
      setLoggingOut(false);
    }
  };

  return (
    <div className="min-w-0 space-y-6 pb-8 sm:space-y-8">
      <SectionHeading
        eyebrow="Personal Account"
        title="My Profile"
        description="Manage your identity, security, wallet and account preferences."
      />

      {/* Premium Profile Card */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative isolate min-w-0 overflow-hidden rounded-3xl border border-tradex-electric/25 bg-gradient-to-br from-[#102F5B] via-[#0A1D39] to-[#061226] p-5 shadow-blue-glow sm:p-7"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 -z-10 h-56 w-56 rounded-full bg-emerald-400/10 blur-3xl"
        />

        <div className="relative flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center">
          <div className="relative flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-[28px] border border-blue-300/30 bg-gradient-to-br from-blue-400/25 to-blue-700/10 text-blue-200 shadow-[0_0_35px_rgba(59,130,246,0.22)]">
            <CircleUserRound size={48} strokeWidth={1.5} />
            <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-4 border-[#0A1D39] bg-emerald-400 text-[#062018]">
              <BadgeCheck size={15} />
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-blue-300 sm:text-xs">
                SPL TradeX Pro
              </span>
              <Sparkles size={14} className="text-emerald-300" />
            </div>

            <h2 className="mt-2 break-words text-2xl font-black tracking-tight text-white sm:text-3xl">
              {loading ? "Loading profile..." : fullName}
            </h2>

            <div className="mt-2 flex min-w-0 items-center gap-2 text-xs text-slate-300 sm:text-sm">
              <Mail size={14} className="shrink-0 text-blue-300" />
              <span className="break-all">{email}</span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-[10px] font-bold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                {accountStatus}
              </span>

              <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[10px] font-bold text-slate-300">
                ID: {accountId}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:w-44 sm:grid-cols-1">
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-xl">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">
                Member Since
              </p>
              <p className="mt-1 text-sm font-extrabold text-white">
                {createdAt}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-xl">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-slate-400">
                Account Type
              </p>
              <p className="mt-1 text-sm font-extrabold text-white">
                Standard Member
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Separate Wallet, Deposit, Withdrawal and KYC Cards */}
      <section>
        <div className="mb-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-electric">
            Quick Access
          </p>
          <h2 className="mt-1 text-lg font-extrabold text-white">
            Financial Services
          </h2>
          <p className="mt-1 text-xs text-tradex-secondary">
            Access your wallet and account verification services.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <QuickAction
            icon={Wallet}
            title="My Wallet"
            subtitle="Balance and transactions"
            to="/wallet"
            tone={{
              box: "border-blue-400/20 bg-blue-500/10 text-blue-300",
              glow: "bg-blue-500/15",
            }}
          />

          <QuickAction
            icon={ArrowDownToLine}
            title="Add Money"
            subtitle="Deposit funds"
            to="/wallet"
            tone={{
              box: "border-emerald-400/20 bg-emerald-500/10 text-emerald-300",
              glow: "bg-emerald-500/15",
            }}
          />

          <QuickAction
            icon={ArrowUpFromLine}
            title="Withdrawal"
            subtitle="Payout requests"
            to="/wallet"
            tone={{
              box: "border-cyan-400/20 bg-cyan-500/10 text-cyan-300",
              glow: "bg-cyan-500/15",
            }}
          />

          <button
            type="button"
            onClick={() => showFeatureInfo("KYC Verification")}
            className="group relative min-w-0 overflow-hidden rounded-2xl border border-tradex-border/80 bg-gradient-to-br from-tradex-card to-tradex-elevated p-4 text-left shadow-premium transition duration-200 hover:-translate-y-1 hover:border-amber-400/40 sm:rounded-3xl sm:p-5"
          >
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-amber-500/10 blur-2xl" />
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/20 bg-amber-500/10 text-amber-300">
              <Fingerprint size={23} />
            </div>
            <h3 className="relative mt-4 text-sm font-extrabold text-white sm:text-base">
              KYC
            </h3>
            <p className="relative mt-1 text-[10px] leading-5 text-tradex-secondary sm:text-xs">
              Identity verification
            </p>
            <div className="relative mt-3 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-tradex-muted">
                View
              </span>
              <ChevronRight size={17} className="text-tradex-muted" />
            </div>
          </button>
        </div>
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

      {/* Wallet and Payments */}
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

      {/* Partner Login Card */}
      <button
        type="button"
        onClick={() => showFeatureInfo("Partner Login")}
        className="group relative flex w-full min-w-0 items-center gap-4 overflow-hidden rounded-2xl border border-blue-400/25 bg-gradient-to-r from-[#102F5B] via-[#0B2142] to-[#08172D] p-4 text-left shadow-blue-glow transition hover:border-blue-300/50 sm:rounded-3xl sm:p-5"
      >
        <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full bg-blue-500/15 blur-3xl" />

        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-300/25 bg-blue-400/10 text-blue-200">
          <Building2 size={26} />
        </div>

        <div className="relative min-w-0 flex-1">
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-blue-300">
            Business Access
          </p>
          <h3 className="mt-1 text-base font-extrabold text-white">
            Partner Login
          </h3>
          <p className="mt-1 text-xs leading-5 text-slate-300">
            Access the dedicated partner portal.
          </p>
        </div>

        <ChevronRight
          size={21}
          className="relative shrink-0 text-blue-300 transition group-hover:translate-x-1"
        />
      </button>

      {/* Settings Card */}
      <Link
        to="/settings"
        className="group flex min-w-0 items-center gap-4 rounded-2xl border border-tradex-border/80 bg-tradex-card p-4 shadow-premium transition hover:border-tradex-electric/40 sm:rounded-3xl sm:p-5"
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
          <Settings size={23} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-extrabold text-white">
            Settings
          </h3>
          <p className="mt-1 text-xs leading-5 text-tradex-secondary">
            Manage preferences, security and account controls.
          </p>
        </div>

        <ChevronRight size={20} className="shrink-0 text-tradex-muted" />
      </Link>

      {/* Need Help - directly below Settings */}
      <section className={`${panel} flex items-center gap-3 p-4 sm:p-5`}>
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
          <Headphones size={23} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-extrabold text-white">
            Need Help?
          </h3>
          <p className="mt-1 text-xs leading-5 text-tradex-secondary">
            Contact and support services will be available after support integration.
          </p>
        </div>
      </section>

      {/* Logout - last action */}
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

          <ChevronRight size={19} className="shrink-0 text-red-400" />
        </button>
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
                This feature is pending secure backend and dedicated page integration. Verification and appropriate security controls must be implemented before it can be activated.
              </p>

              <div className="mt-5 rounded-2xl border border-tradex-warning/20 bg-tradex-warning/5 p-3">
                <p className="text-xs leading-5 text-tradex-warning">
                  This feature is not active yet. Your account data will not be changed by this action.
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
                Are you sure you want to log out of your SPL TradeX Pro account?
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
