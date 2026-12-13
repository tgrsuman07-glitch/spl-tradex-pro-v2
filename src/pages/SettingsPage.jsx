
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
  LoaderCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";

const settingsGroups = [
  {
    title: "Account",
    description: "Manage your account preferences and regional settings.",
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
    items: [
      {
        icon: Palette,
        name: "Appearance",
        detail: "Display and interface preferences",
      },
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

const panelClass =
  "min-w-0 rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

export default function SettingsPage() {
  const [showDeleteInfo, setShowDeleteInfo] = useState(false);

  return (
    <div className="min-w-0 space-y-7 pb-6 sm:space-y-9">
      <SectionHeading
        eyebrow="Account Preferences"
        title="Settings"
        description="Manage your account, preferences and security."
      />

      <div className="space-y-4 sm:space-y-6">
        {settingsGroups.map((group, index) => (
          <motion.section
            key={group.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.25 }}
            className={`${panelClass} overflow-hidden p-4 sm:p-6`}
          >
            <div className="mb-4 sm:mb-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-electric">
                Settings Category
              </p>

              <h2 className="mt-2 text-lg font-extrabold text-white sm:text-xl">
                {group.title}
              </h2>

              <p className="mt-1 text-xs leading-5 text-tradex-secondary sm:text-sm">
                {group.description}
              </p>
            </div>

            <div className="divide-y divide-tradex-border/70">
              {group.items.map((item, itemIndex) => {
                const Icon = item.icon;

                return (
                  <motion.button
                    key={item.name}
                    type="button"
                    disabled
                    aria-disabled="true"
                    title="Available after secure settings integration"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: index * 0.05 + itemIndex * 0.03,
                    }}
                    className="flex min-h-[76px] w-full min-w-0 items-center gap-3 py-4 text-left opacity-75 sm:gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-tradex-border bg-tradex-elevated text-tradex-electric">
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="break-words text-sm font-bold text-white">
                        {item.name}
                      </h3>

                      <p className="mt-1 break-words text-[11px] leading-5 text-tradex-secondary sm:text-xs">
                        {item.detail}
                      </p>
                    </div>

                    <ChevronRight
                      size={19}
                      className="shrink-0 text-tradex-muted"
                    />
                  </motion.button>
                );
              })}
            </div>
          </motion.section>
        ))}
      </div>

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
              Review the account deletion process, data retention requirements and security checks before requesting account closure.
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

      {/* Settings Integration */}
      <section className="min-w-0 rounded-2xl border border-tradex-electric/20 bg-tradex-blue/5 p-4 sm:rounded-3xl sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-electric/20 bg-tradex-blue/10 text-tradex-electric">
            <Settings size={21} />
          </div>

          <h3 className="font-extrabold text-white">
            Settings Integration
          </h3>
        </div>

        <p className="mt-3 text-xs leading-6 text-tradex-secondary sm:text-sm">
          Account preferences will become interactive after secure authentication and user preference services are connected. Protected settings must be updated through authenticated backend services.
        </p>
      </section>

      <p className="text-center text-[10px] leading-5 text-tradex-muted">
        SPL TradeX Pro · Account Preferences and Security
      </p>

      {/* Account Deletion Information */}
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
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-slate-400 hover:bg-white/5"
                >
                  <X size={18} />
                </button>
              </div>

              <h3 className="mt-5 text-xl font-black text-white">
                Account Deletion
              </h3>

              <p className="mt-3 text-sm leading-6 text-tradex-secondary">
                Account deletion requires identity verification, a review of pending transactions and compliance with applicable data retention requirements.
              </p>

              <div className="mt-4 rounded-2xl border border-red-400/20 bg-red-500/[0.06] p-3">
                <p className="text-xs leading-5 text-red-300">
                  Account deletion requests are not enabled yet. No account or personal data will be deleted from this screen.
                </p>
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
