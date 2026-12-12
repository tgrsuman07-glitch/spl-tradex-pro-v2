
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

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Account preferences"
        title="Settings"
        description="Manage your account, preferences and security."
      />

      <div className="space-y-6">
        {settingsGroups.map((group, index) => (
          <motion.section
            key={group.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div className="mb-5">
              <h2 className="text-lg font-extrabold text-slate-900">
                {group.title}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {group.description}
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.name}
                    type="button"
                    disabled
                    className="flex w-full items-center gap-4 py-4 text-left opacity-70"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-slate-800">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {item.detail}
                      </p>
                    </div>

                    <ChevronRight
                      size={19}
                      className="shrink-0 text-slate-400"
                    />
                  </button>
                );
              })}
            </div>
          </motion.section>
        ))}
      </div>

      <section className="rounded-3xl border border-blue-100 bg-blue-50/70 p-5">
        <div className="flex items-center gap-3">
          <Settings size={21} className="text-blue-700" />
          <h3 className="font-bold text-blue-900">
            Settings Integration
          </h3>
        </div>

        <p className="mt-2 text-sm leading-6 text-blue-800/80">
          Account settings will become interactive after secure
          authentication and user preference services are connected.
        </p>
      </section>
    </div>
  );
}
