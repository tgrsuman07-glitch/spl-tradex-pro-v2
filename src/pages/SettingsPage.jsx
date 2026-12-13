
import React, { useState } from "react";
import {
  Settings,
  ShieldCheck,
  Bell,
  Palette,
  Globe,
  LockKeyhole,
  ChevronRight,
  Trash2,
  AlertTriangle,
  X,
  Sparkles,
  SlidersHorizontal,
  ShieldAlert,
  Fingerprint,
  Info,
  Moon,
  Sun,
  Monitor,
  Check,
} from "lucide-react";

import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";
import { useTheme } from "../context/ThemeContext.jsx";

const settingsGroups = [
  {
    title: "Account",
    description: "Manage your account preferences and regional settings.",
    icon: Globe,
    items: [
      {
        icon: Globe,
        name: "Language and Region",
        detail: "Language, timezone and regional preferences",
      },
    ],
  },
  {
    title: "Preferences",
    description: "Customize your trading experience.",
    icon: SlidersHorizontal,
    items: [
      {
        icon: Bell,
        name: "Notifications",
        detail: "Manage notification preferences",
      },
    ],
  },
  {
    title: "Security",
    description: "Protect your account and personal information.",
    icon: ShieldCheck,
    items: [
      {
        icon: LockKeyhole,
        name: "Login and Password",
        detail: "Password and login security",
      },
      {
        icon: ShieldCheck,
        name: "Security Center",
        detail: "Account protection and security information",
      },
    ],
  },
];

const themes = [
  {
    id: "dark",
    name: "Obsidian Ocean",
    description: "Premium midnight dark experience",
    icon: Moon,
    background: "#080D18",
    card: "#17253A",
    accent: "#21C8F6",
    text: "#F3F7FF",
  },
  {
    id: "light",
    name: "Pearl Platinum",
    description: "Elegant white and platinum experience",
    icon: Sun,
    background: "#F4F6FA",
    card: "#FFFFFF",
    accent: "#2878F0",
    text: "#17263E",
  },
  {
    id: "system",
    name: "System Default",
    description: "Follow your device appearance setting",
    icon: Monitor,
    background: "linear-gradient(135deg, #080D18 50%, #F4F6FA 50%)",
    card: "#AAB7C9",
    accent: "#2878F0",
    text: "#FFFFFF",
  },
];

const panelClass =
  "min-w-0 overflow-hidden rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

function SettingsItem({ item }) {
  const Icon = item.icon;

  return (
    <button
      type="button"
      disabled
      aria-disabled="true"
      title="Available after secure settings integration"
      className="group flex min-h-[76px] w-full min-w-0 items-center gap-3 border-t border-tradex-border/60 py-4 text-left opacity-75 first:border-t-0 sm:gap-4"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-tradex-border bg-tradex-elevated text-tradex-electric">
        <Icon size={20} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="break-words text-sm font-bold text-tradex-text">
          {item.name}
        </h3>

        <p className="mt-1 break-words text-[11px] leading-5 text-tradex-secondary sm:text-xs">
          {item.detail}
        </p>

        <p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-tradex-muted">
          Integration Pending
        </p>
      </div>

      <ChevronRight size={19} className="shrink-0 text-tradex-muted" />
    </button>
  );
}

function ThemePreview({ theme, selected, onClick }) {
  const Icon = theme.icon;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`group w-full rounded-2xl border p-3 text-left transition-all duration-200 ${
        selected
          ? "border-tradex-electric ring-2 ring-tradex-electric/20"
          : "border-tradex-border hover:border-tradex-electric/50"
      }`}
    >
      <div
        className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl border border-black/10"
        style={{ background: theme.background }}
      >
        <div
          className="w-[78%] rounded-xl border border-black/10 p-3 shadow-lg"
          style={{ background: theme.card }}
        >
          <div className="flex items-center gap-2">
            <div
              className="h-5 w-5 rounded-md"
              style={{ background: theme.accent }}
            />
            <div
              className="h-2 w-16 rounded-full opacity-70"
              style={{ background: theme.text }}
            />
          </div>

          <div
            className="mt-3 h-2 w-full rounded-full opacity-20"
            style={{ background: theme.text }}
          />

          <div
            className="mt-2 h-2 w-2/3 rounded-full opacity-20"
            style={{ background: theme.text }}
          />
        </div>

        {selected && (
          <div className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-tradex-green text-[#031A13]">
            <Check size={16} />
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <Icon size={17} className="shrink-0 text-tradex-electric" />
        <span className="text-sm font-extrabold text-tradex-text">
          {theme.name}
        </span>
      </div>

      <p className="mt-1 text-[11px] leading-5 text-tradex-secondary">
        {theme.description}
      </p>

      {selected && (
        <p className="mt-2 text-[9px] font-bold uppercase tracking-wider text-tradex-green">
          Currently Selected
        </p>
      )}
    </button>
  );
}

export default function SettingsPage() {
  const [showDeleteInfo, setShowDeleteInfo] = useState(false);

  const { preference, resolvedTheme, setTheme } = useTheme();

  return (
    <div className="min-w-0 space-y-7 pb-8 sm:space-y-9">
      <SectionHeading
        eyebrow="Account Preferences"
        title="Settings"
        description="Control your account preferences, interface and security."
      />

      {/* Settings Overview */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl border border-tradex-electric/20 bg-gradient-to-br from-[#0A2340] via-[#071D35] to-[#06152A] p-5 shadow-premium sm:rounded-3xl sm:p-6"
      >
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-tradex-electric/10 blur-3xl" />

        <div className="relative flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-tradex-electric/25 bg-tradex-blue/10 text-tradex-electric shadow-blue-glow">
            <Settings size={27} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-tradex-electric">
              Control Center
            </p>

            <h2 className="mt-1 text-lg font-black text-white sm:text-xl">
              Account Settings
            </h2>

            <p className="mt-1 text-xs leading-5 text-tradex-secondary">
              Your account preferences in one secure place.
            </p>
          </div>

          <Sparkles size={20} className="shrink-0 text-tradex-gold" />
        </div>
      </motion.section>

      {/* Appearance and Theme Selection */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${panelClass} p-4 sm:p-6`}
      >
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
            <Palette size={22} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-electric">
              Personalization
            </p>

            <h2 className="mt-1 text-lg font-extrabold text-tradex-text sm:text-xl">
              Appearance
            </h2>

            <p className="mt-1 text-xs leading-5 text-tradex-secondary sm:text-sm">
              Choose your preferred SPL TradeX Pro interface.
              Your selection is saved automatically.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {themes.map((theme) => (
            <ThemePreview
              key={theme.id}
              theme={theme}
              selected={preference === theme.id}
              onClick={() => setTheme(theme.id)}
            />
          ))}
        </div>

        <div className="mt-4 flex items-center gap-3 rounded-xl border border-tradex-border bg-tradex-bg-secondary p-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-tradex-blue/10 text-tradex-electric">
            <Check size={18} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-tradex-text">
              Theme Active
            </p>
            <p className="mt-1 text-[11px] text-tradex-secondary">
              {preference === "system"
                ? `System Default · Currently ${resolvedTheme === "dark" ? "Dark" : "White"}`
                : preference === "dark"
                  ? "Obsidian Ocean · Dark Mode"
                  : "Pearl Platinum · White Mode"}
            </p>
          </div>

          <span className="rounded-full bg-tradex-green/10 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-tradex-green">
            Active
          </span>
        </div>
      </motion.section>

      {/* Settings Categories */}
      <div className="space-y-5 sm:space-y-6">
        {settingsGroups.map((group, index) => {
          const GroupIcon = group.icon;

          return (
            <motion.section
              key={group.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, duration: 0.3 }}
              className={`${panelClass} p-4 sm:p-6`}
            >
              <div className="mb-4 flex items-start gap-3 sm:mb-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-border bg-tradex-elevated text-tradex-electric">
                  <GroupIcon size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-electric">
                    Settings Category
                  </p>

                  <h2 className="mt-1 text-lg font-extrabold text-tradex-text sm:text-xl">
                    {group.title}
                  </h2>

                  <p className="mt-1 text-xs leading-5 text-tradex-secondary sm:text-sm">
                    {group.description}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-tradex-border/60">
                {group.items.map((item) => (
                  <SettingsItem key={item.name} item={item} />
                ))}
              </div>
            </motion.section>
          );
        })}
      </div>

      {/* Security Information */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${panelClass} p-4 sm:p-6`}
      >
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-tradex-green/20 bg-tradex-green/10 text-tradex-green">
            <Fingerprint size={23} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-green">
              Account Protection
            </p>

            <h2 className="mt-1 text-base font-extrabold text-tradex-text">
              Security First
            </h2>

            <p className="mt-2 text-xs leading-6 text-tradex-secondary sm:text-sm">
              Sensitive account settings should only be changed through
              authenticated and protected services. Never share your
              password, verification code or private credentials.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Protected Account Deletion */}
      <section className="overflow-hidden rounded-2xl border border-red-400/20 bg-gradient-to-br from-[#25131B] to-[#11131E] p-4 sm:rounded-3xl sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-red-400/20 bg-red-500/10 text-red-400">
            <Trash2 size={23} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-red-400">
              Protected Action
            </p>

            <h2 className="mt-2 text-lg font-extrabold text-white">
              Delete Account
            </h2>

            <p className="mt-2 text-xs leading-6 text-tradex-secondary sm:text-sm">
              Review the account deletion process, data retention
              requirements and security checks before requesting account
              closure.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowDeleteInfo(true)}
          className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-red-400/25 bg-red-500/10 text-sm font-extrabold text-red-300 transition hover:bg-red-500/20"
        >
          <Trash2 size={17} />
          Review Account Deletion
          <ChevronRight size={17} />
        </button>
      </section>

      {/* Settings Integration Notice */}
      <section className="min-w-0 rounded-2xl border border-tradex-electric/20 bg-tradex-blue/5 p-4 sm:rounded-3xl sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
            <Info size={21} />
          </div>

          <div>
            <h3 className="font-extrabold text-tradex-text">
              Settings Integration
            </h3>

            <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-tradex-muted">
              Secure Backend Required
            </p>
          </div>
        </div>

        <p className="mt-3 text-xs leading-6 text-tradex-secondary sm:text-sm">
          Theme preferences are available locally. Other protected
          account preferences will become interactive after their
          secure services are connected.
        </p>
      </section>

      <p className="text-center text-[10px] leading-5 text-tradex-muted">
        SPL TradeX Pro · Account Preferences and Security
      </p>

      {/* Account Deletion Information Modal */}
      <AnimatePresence>
        {showDeleteInfo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setShowDeleteInfo(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-md rounded-3xl border border-red-400/20 bg-[#0B1424] p-5 shadow-2xl sm:p-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-red-400/20 bg-red-500/10 text-red-400">
                  <AlertTriangle size={25} />
                </div>

                <button
                  type="button"
                  onClick={() => setShowDeleteInfo(false)}
                  aria-label="Close"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition hover:bg-white/5 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-red-400">
                Protected Account Action
              </p>

              <h3 className="mt-2 text-xl font-black text-white">
                Account Deletion
              </h3>

              <p className="mt-3 text-sm leading-6 text-tradex-secondary">
                Account deletion requires identity verification, a review
                of pending transactions and compliance with applicable
                data retention requirements.
              </p>

              <div className="mt-4 rounded-2xl border border-red-400/20 bg-red-500/[0.06] p-3">
                <div className="flex items-start gap-2">
                  <ShieldAlert
                    size={17}
                    className="mt-0.5 shrink-0 text-red-400"
                  />

                  <p className="text-xs leading-5 text-red-300">
                    Account deletion requests are not enabled yet. No
                    account or personal data will be deleted from this
                    screen.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowDeleteInfo(false)}
                className="mt-5 h-12 w-full rounded-xl bg-tradex-blue text-sm font-extrabold text-white transition hover:bg-blue-600"
              >
                I Understand
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
