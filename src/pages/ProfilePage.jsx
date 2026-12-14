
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
  CircleHelp,
  Bell,
  Smartphone,
  Crown,
} from "lucide-react";

import { useAuth } from "../context/AuthContext.jsx";
import SectionHeading from "../components/SectionHeading.jsx";

const panel =
  "min-w-0 overflow-hidden rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-card)] shadow-[var(--tx-shadow-card)] sm:rounded-3xl";

const toneClasses = {
  blue: "border-[var(--tx-blue)]/20 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]",
  green: "border-[var(--tx-success)]/20 bg-[var(--tx-success)]/10 text-[var(--tx-success)]",
  violet: "border-violet-400/20 bg-violet-400/10 text-violet-400",
  amber: "border-[var(--tx-warning)]/20 bg-[var(--tx-warning)]/10 text-[var(--tx-warning)]",
  cyan: "border-cyan-400/20 bg-cyan-400/10 text-cyan-400",
  red: "border-[var(--tx-danger)]/20 bg-[var(--tx-danger)]/10 text-[var(--tx-danger)]",
};

function FeatureCard({
  icon: Icon,
  title,
  description,
  to,
  onClick,
  badge,
  tone = "blue",
}) {
  const content = (
    <>
      <div className="flex items-start justify-between gap-2">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${toneClasses[tone]}`}
        >
          <Icon size={22} />
        </div>

        {badge && (
          <span className="rounded-full border border-[var(--tx-warning)]/20 bg-[var(--tx-warning)]/10 px-2 py-1 text-[9px] font-bold text-[var(--tx-warning)]">
            {badge}
          </span>
        )}
      </div>

      <h3 className="mt-4 break-words text-sm font-extrabold text-[var(--tx-text)] sm:text-base">
        {title}
      </h3>

      <p className="mt-1 min-h-[36px] break-words text-[10px] leading-5 text-[var(--tx-secondary)] sm:text-xs">
        {description}
      </p>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--tx-muted)]">
          Open
        </span>

        <ChevronRight
          size={17}
          className="text-[var(--tx-muted)] transition group-hover:translate-x-1 group-hover:text-[var(--tx-blue)]"
        />
      </div>
    </>
  );

  const className =
    "group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] p-4 text-left shadow-[var(--tx-shadow-card)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--tx-blue)]/40 sm:rounded-3xl sm:p-5";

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
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--tx-blue)]">
          Account Services
        </p>

        <h2 className="mt-1 text-lg font-extrabold text-[var(--tx-text)] sm:text-xl">
          {title}
        </h2>

        <p className="mt-1 text-xs leading-5 text-[var(--tx-secondary)]">
          {description}
        </p>
      </div>

      <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {children}
      </div>
    </section>
  );
}

function InformationModal({ title, onClose }) {
  return (
    <AnimatePresence>
      {title && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.97 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-[var(--tx-border)] bg-[var(--tx-card)] p-5 shadow-2xl sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--tx-blue)]/20 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
                <ShieldCheck size={22} />
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--tx-border)] text-[var(--tx-secondary)] hover:bg-[var(--tx-bg-secondary)]"
              >
                <X size={18} />
              </button>
            </div>

            <h3 className="mt-5 text-lg font-extrabold text-[var(--tx-text)]">
              {title}
            </h3>

            <p className="mt-3 text-sm leading-6 text-[var(--tx-secondary)]">
              This feature is pending secure backend and dedicated page
              integration. Verification and appropriate security controls
              must be implemented before activation.
            </p>

            <div className="mt-5 rounded-2xl border border-[var(--tx-warning)]/20 bg-[var(--tx-warning)]/[0.06] p-3">
              <p className="text-xs leading-5 text-[var(--tx-warning)]">
                This feature is not active yet. Your account data will not
                be changed by this action.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-5 h-12 w-full rounded-xl bg-[var(--tx-blue)] text-sm font-extrabold text-white transition hover:opacity-90"
            >
              Understood
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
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
    <div className="relative min-w-0 space-y-7 pb-10 sm:space-y-9">
      <div className="pointer-events-none absolute -right-28 top-24 -z-10 h-72 w-72 rounded-full bg-[var(--tx-blue)]/[0.07] blur-[100px]" />

      <SectionHeading
        eyebrow="Personal Account"
        title="My Profile"
        description="Your personal identity and account command center."
      />

      {/* Identity Card */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative isolate min-w-0 overflow-hidden rounded-[28px] border border-[var(--tx-blue)]/25 bg-[var(--tx-card)] shadow-[var(--tx-shadow-card)] sm:rounded-[34px]"
      >
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#12396B] via-[#0B1D39] to-[#050B16] opacity-95" />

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
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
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

      {/* Financial Services */}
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
          onClick={() => setActiveInfo("KYC Verification")}
          badge="Pending"
          tone="amber"
        />

        <FeatureCard
          icon={CreditCard}
          title="Payment Methods"
          description="Bank and payout account management."
          onClick={() => setActiveInfo("Payment Methods")}
          badge="Pending"
          tone="violet"
        />
      </FeatureSection>

      {/* Personal Information */}
      <FeatureSection
        title="Personal Information"
        description="Manage your registered identity and contact details."
      >
        <FeatureCard
          icon={UserRound}
          title="Basic Information"
          description="Your registered name and personal details."
          onClick={() => setActiveInfo("Basic Information")}
          tone="blue"
        />

        <FeatureCard
          icon={Mail}
          title="Email Address"
          description={email}
          onClick={() => setActiveInfo("Email Address")}
          tone="cyan"
        />

        <FeatureCard
          icon={Smartphone}
          title="Mobile Number"
          description="Manage your registered phone number."
          onClick={() => setActiveInfo("Mobile Number")}
          badge="Pending"
          tone="green"
        />
      </FeatureSection>

      {/* Security */}
      <FeatureSection
        title="Security Center"
        description="Account protection, access and security monitoring."
      >
        <FeatureCard
          icon={ShieldCheck}
          title="Security Overview"
          description="Review your account protection status."
          onClick={() => setActiveInfo("Security Overview")}
          tone="green"
        />

        <FeatureCard
          icon={KeyRound}
          title="Password & Login"
          description="Password and login protection."
          onClick={() => setActiveInfo("Password & Login")}
          tone="blue"
        />

        <FeatureCard
          icon={LockKeyhole}
          title="Privacy & Access"
          description="Account privacy and access controls."
          onClick={() => setActiveInfo("Privacy & Access")}
          tone="violet"
        />

        <FeatureCard
          icon={Activity}
          title="Account Activity"
          description="Login history and security events."
          onClick={() => setActiveInfo("Account Activity")}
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

      {/* Legal */}
      <FeatureSection
        title="Legal & Policies"
        description="Important platform information and user policies."
      >
        <FeatureCard
          icon={FileText}
          title="Terms & Conditions"
          description="Platform terms and user responsibilities."
          onClick={() => setActiveInfo("Terms & Conditions")}
          tone="blue"
        />

        <FeatureCard
          icon={Globe}
          title="Privacy Policy"
          description="How personal information is handled."
          onClick={() => setActiveInfo("Privacy Policy")}
          tone="green"
        />

        <FeatureCard
          icon={Eye}
          title="Risk Disclosure"
          description="Understand trading and investment risks."
          onClick={() => setActiveInfo("Risk Disclosure")}
          tone="amber"
        />
      </FeatureSection>

      {/* Support */}
      <section className={`${panel} p-4 sm:p-5`}>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-400">
            <Headphones size={23} />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-extrabold text-[var(--tx-text)]">
              Need Help?
            </h3>

            <p className="mt-1 text-xs leading-5 text-[var(--tx-secondary)]">
              Get assistance with your account and platform services.
            </p>
          </div>

          <ChevronRight size={19} className="text-[var(--tx-muted)]" />
        </div>

        <button
          type="button"
          onClick={() => setActiveInfo("Help & Support")}
          className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] text-xs font-bold text-[var(--tx-text)] transition hover:border-[var(--tx-blue)]/40"
        >
          <CircleHelp size={16} />
          Open Support Center
        </button>
      </section>

      {/* Settings */}
      <Link
        to="/settings"
        className="group flex min-w-0 items-center gap-4 rounded-2xl border border-[var(--tx-border)] bg-[var(--tx-card)] p-4 shadow-[var(--tx-shadow-card)] transition hover:border-[var(--tx-blue)]/40 sm:rounded-3xl sm:p-5"
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--tx-blue)]/20 bg-[var(--tx-blue)]/10 text-[var(--tx-blue)]">
          <Settings size={23} />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-extrabold text-[var(--tx-text)]">
            Settings
          </h3>

          <p className="mt-1 text-xs leading-5 text-[var(--tx-secondary)]">
            Preferences and account controls.
          </p>
        </div>

        <ChevronRight
          size={20}
          className="text-[var(--tx-muted)] transition group-hover:translate-x-1"
        />
      </Link>

      {/* Logout */}
      <section className="rounded-2xl border border-[var(--tx-danger)]/20 bg-[var(--tx-danger)]/[0.04] p-4 sm:rounded-3xl sm:p-5">
        <button
          type="button"
          onClick={() => {
            setLogoutError("");
            setShowLogout(true);
          }}
          className="flex min-h-[58px] w-full items-center gap-3 text-left"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--tx-danger)]/20 bg-[var(--tx-danger)]/10 text-[var(--tx-danger)]">
            <LogOut size={21} />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-extrabold text-[var(--tx-danger)]">
              Logout
            </h3>

            <p className="mt-1 text-xs text-[var(--tx-secondary)]">
              Securely sign out from your account.
            </p>
          </div>

          <ChevronRight size={19} className="text-[var(--tx-danger)]" />
        </button>
      </section>

      {/* Partner Login */}
      <button
        type="button"
        onClick={() => setActiveInfo("Partner Login")}
        className="group relative flex w-full min-w-0 items-center gap-4 overflow-hidden rounded-2xl border border-[var(--tx-blue)]/25 bg-gradient-to-r from-[#102F5B] via-[#0B2142] to-[#08172D] p-4 text-left shadow-[0_10px_35px_rgba(20,80,180,0.15)] transition hover:border-blue-300/50 sm:rounded-3xl sm:p-5"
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

        <ChevronRight
          size={21}
          className="relative shrink-0 text-blue-300 transition group-hover:translate-x-1"
        />
      </button>

      <p className="text-center text-[10px] leading-5 text-[var(--tx-muted)]">
        SPL TradeX Pro · Secure Account Command Center
      </p>

      {/* Feature Modal */}
      <InformationModal
        title={activeInfo}
        onClose={() => setActiveInfo("")}
      />

      {/* Logout Confirmation */}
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
              className="w-full max-w-sm rounded-3xl border border-[var(--tx-border)] bg-[var(--tx-card)] p-5 shadow-2xl sm:p-6"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--tx-danger)]/20 bg-[var(--tx-danger)]/10 text-[var(--tx-danger)]">
                <AlertTriangle size={30} />
              </div>

              <h3 className="mt-5 text-center text-xl font-black text-[var(--tx-text)]">
                Confirm Logout
              </h3>

              <p className="mt-3 text-center text-sm leading-6 text-[var(--tx-secondary)]">
                Are you sure you want to log out of your SPL TradeX Pro account?
              </p>

              {logoutError && (
                <p className="mt-4 rounded-xl border border-[var(--tx-danger)]/20 bg-[var(--tx-danger)]/10 p-3 text-xs leading-5 text-[var(--tx-danger)]">
                  {logoutError}
                </p>
              )}

              <div className="mt-6 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={loggingOut}
                  onClick={() => setShowLogout(false)}
                  className="flex h-12 items-center justify-center rounded-xl border border-[var(--tx-border)] bg-[var(--tx-bg-secondary)] text-sm font-bold text-[var(--tx-text)] transition hover:opacity-80 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  disabled={loggingOut}
                  onClick={handleLogout}
                  className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[var(--tx-danger)] text-sm font-extrabold text-white transition hover:opacity-90 disabled:opacity-60"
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
