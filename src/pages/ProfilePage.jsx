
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
  CalendarDays,
  ShieldCheck as SecureIcon,
  CircleHelp,
  Bell,
  Smartphone,
  ClipboardList,
  Crown,
} from "lucide-react";

import { useAuth } from "../context/AuthContext.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

const panel =
  "min-w-0 overflow-hidden rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

function FeatureCard({
  icon: Icon,
  title,
  description,
  to,
  onClick,
  badge,
  tone = "blue",
}) {
  const tones = {
    blue: "border-blue-400/20 bg-blue-500/10 text-blue-300 group-hover:border-blue-400/50",
    green: "border-emerald-400/20 bg-emerald-500/10 text-emerald-300 group-hover:border-emerald-400/50",
    violet: "border-violet-400/20 bg-violet-500/10 text-violet-300 group-hover:border-violet-400/50",
    amber: "border-amber-400/20 bg-amber-500/10 text-amber-300 group-hover:border-amber-400/50",
    cyan: "border-cyan-400/20 bg-cyan-500/10 text-cyan-300 group-hover:border-cyan-400/50",
    red: "border-red-400/20 bg-red-500/10 text-red-300 group-hover:border-red-400/50",
  };

  const content = (
    <>
      <div className="flex items-start justify-between gap-2">
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${tones[tone]}`}>
          <Icon size={22} />
        </div>
        {badge && (
          <span className="rounded-full border border-tradex-warning/20 bg-tradex-warning/10 px-2 py-1 text-[9px] font-bold text-tradex-warning">
            {badge}
          </span>
        )}
      </div>

      <h3 className="mt-4 break-words text-sm font-extrabold text-white sm:text-base">
        {title}
      </h3>

      <p className="mt-1 min-h-[36px] text-[10px] leading-5 text-tradex-secondary sm:text-xs">
        {description}
      </p>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-wider text-tradex-muted">
          Open
        </span>
        <ChevronRight
          size={17}
          className="text-tradex-muted transition group-hover:translate-x-1 group-hover:text-tradex-electric"
        />
      </div>
    </>
  );

  const className =
    "group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-tradex-border/80 bg-gradient-to-br from-tradex-card to-tradex-elevated p-4 text-left shadow-premium transition duration-200 hover:-translate-y-1 hover:shadow-blue-glow sm:rounded-3xl sm:p-5";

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

function FeatureSection({ title, description, children }) {
  return (
    <section className="min-w-0">
      <div className="mb-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-electric">
          Account Services
        </p>
        <h2 className="mt-1 text-lg font-extrabold text-white sm:text-xl">
          {title}
        </h2>
        <p className="mt-1 text-xs leading-5 text-tradex-secondary">
          {description}
        </p>
      </div>
      <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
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

  const showFeatureInfo = (feature) => setActiveInfo(feature);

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
    <div className="min-w-0 space-y-7 pb-8 sm:space-y-9">
      <SectionHeading
        eyebrow="Personal Account"
        title="My Profile"
        description="Your personal identity and complete account command center."
      />

      {/* ULTRA PREMIUM IDENTITY CARD */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative isolate min-w-0 overflow-hidden rounded-[28px] border border-blue-300/25 bg-[#071326] shadow-[0_20px_70px_rgba(0,0,0,0.35)] sm:rounded-[34px]"
      >
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#173C70] via-[#0B1D39] to-[#050B16]" />
        <div className="pointer-events-none absolute -right-20 -top-24 -z-10 h-72 w-72 rounded-full bg-blue-500/20 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-28 left-1/3 -z-10 h-64 w-64 rounded-full bg-emerald-400/10 blur-[90px]" />

        <div className="relative p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-blue-300/20 bg-blue-400/10 text-blue-200">
                <Crown size={18} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-blue-200">
                  SPL TRADEX PRO
                </p>
                <p className="mt-0.5 text-[9px] font-semibold tracking-widest text-blue-100/50">
                  PERSONAL ACCOUNT
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-2 text-[10px] font-bold text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_9px_rgba(52,211,153,0.9)]" />
              {accountStatus}
            </span>
          </div>

          <div className="mt-8 flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center">
            <div className="relative mx-auto flex h-28 w-28 shrink-0 items-center justify-center rounded-[32px] border border-blue-200/30 bg-gradient-to-br from-blue-300/25 via-blue-600/15 to-emerald-300/10 text-blue-100 shadow-[0_0_45px_rgba(59,130,246,0.20)] sm:mx-0 sm:h-32 sm:w-32">
              <CircleUserRound size={65} strokeWidth={1.25} />
              <div className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-2xl border-4 border-[#0A1B34] bg-emerald-400 text-[#052319] shadow-lg">
                <BadgeCheck size={17} />
              </div>
            </div>

            <div className="min-w-0 flex-1 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-300">
                  Welcome to your account
                </span>
                <Sparkles size={15} className="text-emerald-300" />
              </div>

              <h2 className="mt-3 break-words text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
                {loading ? "Loading profile..." : fullName}
              </h2>

              <div className="mt-3 flex min-w-0 items-center justify-center gap-2 text-xs text-blue-100/70 sm:justify-start sm:text-sm">
                <Mail size={15} className="shrink-0 text-blue-300" />
                <span className="break-all">{email}</span>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <span className="rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 text-[10px] font-bold text-slate-200">
                  Account ID: {accountId}
                </span>
                <span className="rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 text-[10px] font-bold text-slate-200">
                  <CalendarDays size={12} className="mr-1 inline" />
                  Joined {createdAt}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
            <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-3 sm:p-4">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-blue-100/50">
                Membership
              </p>
              <p className="mt-2 text-sm font-extrabold text-white">
                Standard Member
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-3 sm:p-4">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-blue-100/50">
                Account Security
              </p>
              <p className="mt-2 flex items-center gap-2 text-sm font-extrabold text-emerald-300">
                <ShieldCheck size={16} />
                Protected Access
              </p>
            </div>
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-cyan-300 to-emerald-400" />
      </motion.section>

      {/* FINANCIAL SERVICES */}
      <FeatureSection
        title="Financial Services"
        description="Your wallet, funding and identity verification shortcuts."
      >
        <FeatureCard
          icon={Wallet}
          title="My Wallet"
          description="Balance and transaction history."
          to="/wallet"
          tone="blue"
        />
        <FeatureCard
          icon={ArrowDownToLine}
          title="Add Money"
          description="Deposit currency into your wallet."
          to="/wallet/add-money"
          tone="green"
        />
        <FeatureCard
          icon={ArrowUpFromLine}
          title="Withdrawal"
          description="Manage your payout preferences."
          to="/wallet/withdraw"
          tone="cyan"
        />
        <FeatureCard
          icon={Fingerprint}
          title="KYC Verification"
          description="Identity verification and KYC status."
          onClick={() => showFeatureInfo("KYC Verification")}
          badge="Pending"
          tone="amber"
        />
        <FeatureCard
          icon={CreditCard}
          title="Payment Methods"
          description="Bank and payout account management."
          onClick={() => showFeatureInfo("Payment Methods")}
          badge="Pending"
          tone="violet"
        />
      </FeatureSection>

      {/* PERSONAL INFORMATION */}
      <FeatureSection
        title="Personal Information"
        description="Manage your registered identity and contact details."
      >
        <FeatureCard
          icon={UserRound}
          title="Basic Information"
          description="Your registered name and personal details."
          onClick={() => showFeatureInfo("Basic Information")}
          tone="blue"
        />
        <FeatureCard
          icon={Mail}
          title="Email Address"
          description={email}
          onClick={() => showFeatureInfo("Email Address")}
          tone="cyan"
        />
        <FeatureCard
          icon={Smartphone}
          title="Mobile Number"
          description="Manage your registered phone number."
          onClick={() => showFeatureInfo("Mobile Number")}
          badge="Pending"
          tone="green"
        />
      </FeatureSection>

      {/* SECURITY CENTER */}
      <FeatureSection
        title="Security Center"
        description="Account protection, access and security monitoring."
      >
        <FeatureCard
          icon={ShieldCheck}
          title="Security Overview"
          description="Review your account protection status."
          onClick={() => showFeatureInfo("Security Overview")}
          tone="green"
        />
        <FeatureCard
          icon={KeyRound}
          title="Password & Login"
          description="Password and login protection."
          onClick={() => showFeatureInfo("Password & Login")}
          tone="blue"
        />
        <FeatureCard
          icon={LockKeyhole}
          title="Privacy & Access"
          description="Account privacy and access controls."
          onClick={() => showFeatureInfo("Privacy & Access")}
          tone="violet"
        />
        <FeatureCard
          icon={Activity}
          title="Account Activity"
          description="Login history and security events."
          onClick={() => showFeatureInfo("Account Activity")}
          badge="Pending"
          tone="cyan"
        />
        <FeatureCard
          icon={Bell}
          title="Security Notifications"
          description="Security alerts and account notices."
          to="/notifications"
          tone="amber"
        />
      </FeatureSection>

      {/* LEGAL AND DOCUMENTS */}
      <FeatureSection
        title="Legal & Policies"
        description="Important platform information and user policies."
      >
        <FeatureCard
          icon={FileText}
          title="Terms & Conditions"
          description="Platform terms and user responsibilities."
          onClick={() => showFeatureInfo("Terms & Conditions")}
          tone="blue"
        />
        <FeatureCard
          icon={Globe}
          title="Privacy Policy"
          description="How personal information is handled."
          onClick={() => showFeatureInfo("Privacy Policy")}
          tone="green"
        />
        <FeatureCard
          icon={Eye}
          title="Risk Disclosure"
          description="Understand trading and investment risks."
          onClick={() => showFeatureInfo("Risk Disclosure")}
          tone="amber"
        />
      </FeatureSection>

      {/* SUPPORT */}
      <section className={panel + " p-4 sm:p-5"}>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-500/10 text-cyan-300">
            <Headphones size={23} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-extrabold text-white">Need Help?</h3>
            <p className="mt-1 text-xs leading-5 text-tradex-secondary">
              Get assistance with your account and platform services.
            </p>
          </div>
          <ChevronRight size={19} className="text-tradex-muted" />
        </div>
        <button
          type="button"
          onClick={() => showFeatureInfo("Help & Support")}
          className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-tradex-border bg-tradex-elevated text-xs font-bold text-white transition hover:border-tradex-electric/40"
        >
          <CircleHelp size={16} />
          Open Support Center
        </button>
      </section>

      {/* SETTINGS */}
      <Link
        to="/settings"
        className="group flex min-w-0 items-center gap-4 rounded-2xl border border-tradex-border/80 bg-gradient-to-r from-tradex-card to-tradex-elevated p-4 shadow-premium transition hover:border-tradex-electric/40 sm:rounded-3xl sm:p-5"
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
          <Settings size={23} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-extrabold text-white">Settings</h3>
          <p className="mt-1 text-xs leading-5 text-tradex-secondary">
            Preferences and account controls.
          </p>
        </div>
        <ChevronRight size={20} className="text-tradex-muted transition group-hover:translate-x-1" />
      </Link>

      {/* LOGOUT */}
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
            <h3 className="text-sm font-extrabold text-red-400">Logout</h3>
            <p className="mt-1 text-xs text-tradex-secondary">
              Securely sign out from your account.
            </p>
          </div>
          <ChevronRight size={19} className="text-red-400" />
        </button>
      </section>

      {/* PARTNER LOGIN - ALWAYS LAST */}
      <button
        type="button"
        onClick={() => showFeatureInfo("Partner Login")}
        className="group relative flex w-full min-w-0 items-center gap-4 overflow-hidden rounded-2xl border border-blue-400/25 bg-gradient-to-r from-[#102F5B] via-[#0B2142] to-[#08172D] p-4 text-left shadow-blue-glow transition hover:border-blue-300/50 sm:rounded-3xl sm:p-5"
      >
        <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-blue-500/15 blur-3xl" />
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
        <ChevronRight size={21} className="relative shrink-0 text-blue-300 transition group-hover:translate-x-1" />
      </button>

      <p className="text-center text-[10px] leading-5 text-tradex-muted">
        SPL TradeX Pro · Secure Account Command Center
      </p>

      {/* FEATURE INFORMATION MODAL */}
      <AnimatePresence>
        {activeInfo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setActiveInfo("")}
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
                  <SecureIcon size={22} />
                </div>
                <button
                  type="button"
                  onClick={() => setActiveInfo("")}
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
                onClick={() => setActiveInfo("")}
                className="mt-5 h-12 w-full rounded-xl bg-tradex-blue text-sm font-extrabold text-white transition hover:bg-blue-600"
              >
                Understood
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LOGOUT CONFIRMATION */}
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
