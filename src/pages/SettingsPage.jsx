
import React from "react";
import {
  Settings,
  UserRound,
  ShieldCheck,
  Bell,
  Palette,
  Globe,
  LockKeyhole,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";

const settingsGroups = [
  {
    title: "Account",
    description: "Manage your personal account preferences.",
    items: [
      {
        icon: UserRound,
        name: "Personal Information",
        detail: "Account details and profile information",
      },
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
  return (
    <div className="min-w-0 space-y-7 pb-6 sm:space-y-9">
      <SectionHeading
        eyebrow="Account preferences"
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
                Settings category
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
                    transition={{ delay: index * 0.05 + itemIndex * 0.03 }}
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
          Account settings will become interactive after secure
          authentication and user preference services are connected.
          Protected settings must be updated through authenticated
          backend services.
        </p>
      </section>

      <p className="text-center text-[10px] leading-5 text-tradex-muted">
        SPL TradeX Pro · Account preferences and security
      </p>
    </div>
  );
}
