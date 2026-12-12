
import React from "react";
import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  LockKeyhole,
  Settings,
  ChevronRight,
  CircleUserRound,
} from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";

const profileItems = [
  {
    icon: UserRound,
    title: "Personal Information",
    description: "Manage your name and personal details.",
  },
  {
    icon: Mail,
    title: "Email Address",
    description: "Your registered email information.",
  },
  {
    icon: Phone,
    title: "Phone Number",
    description: "Your registered contact information.",
  },
  {
    icon: LockKeyhole,
    title: "Login & Security",
    description: "Manage password and account protection.",
  },
  {
    icon: Settings,
    title: "Account Preferences",
    description: "Manage your profile preferences.",
  },
];

const panelClass =
  "min-w-0 rounded-2xl border border-tradex-border/80 bg-tradex-card shadow-premium sm:rounded-3xl";

export default function ProfilePage() {
  return (
    <div className="min-w-0 space-y-7 pb-6 sm:space-y-9">
      <SectionHeading
        eyebrow="Personal account"
        title="My Profile"
        description="View and manage your SPL TradeX Pro account."
      />

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="relative isolate min-w-0 overflow-hidden rounded-3xl border border-tradex-electric/25 bg-gradient-to-br from-[#0B2850] via-[#071A35] to-[#061226] p-5 shadow-blue-glow sm:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full bg-tradex-blue/20 blur-3xl"
        />

        <div className="relative flex min-w-0 flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-tradex-electric/30 bg-tradex-blue/15 text-tradex-electric shadow-blue-glow">
            <CircleUserRound size={43} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-tradex-electric">
              Account Profile
            </p>

            <h2 className="mt-2 break-words text-xl font-black text-white sm:text-2xl">
              User Name
            </h2>

            <p className="mt-2 text-xs leading-6 text-tradex-secondary sm:text-sm">
              Account details will appear after secure authentication.
            </p>
          </div>

          <div className="w-fit rounded-full border border-tradex-warning/25 bg-tradex-warning/10 px-4 py-2 text-[10px] font-bold text-tradex-warning">
            Profile connection pending
          </div>
        </div>
      </motion.section>

      <section className={`${panelClass} overflow-hidden p-4 sm:p-6`}>
        <div className="mb-4 sm:mb-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tradex-electric sm:text-xs">
            Account management
          </p>

          <h2 className="mt-2 text-lg font-extrabold text-white sm:text-xl">
            Account Details
          </h2>

          <p className="mt-1 text-xs leading-5 text-tradex-secondary sm:text-sm">
            Your account information and security options.
          </p>
        </div>

        <div className="divide-y divide-tradex-border/70">
          {profileItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04, duration: 0.25 }}
                className="group flex min-w-0 items-center gap-3 py-4 sm:gap-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-tradex-border bg-tradex-elevated text-tradex-electric transition group-hover:border-tradex-electric/40 group-hover:bg-tradex-blue/10">
                  <Icon size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="break-words text-sm font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-1 break-words text-[11px] leading-5 text-tradex-secondary sm:text-xs">
                    {item.description}
                  </p>
                </div>

                <ChevronRight
                  size={19}
                  className="shrink-0 text-tradex-muted transition group-hover:translate-x-1 group-hover:text-tradex-electric"
                />
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="min-w-0 rounded-2xl border border-tradex-success/20 bg-tradex-success/5 p-4 sm:rounded-3xl sm:p-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-tradex-success/20 bg-tradex-success/10 text-tradex-success">
            <ShieldCheck size={21} />
          </div>

          <h3 className="font-extrabold text-white">
            Account Protection
          </h3>
        </div>

        <p className="mt-3 text-xs leading-6 text-tradex-secondary sm:text-sm">
          Your personal information must be accessed and updated
          through authenticated backend services with proper
          account permissions.
        </p>
      </section>

      <p className="text-center text-[10px] leading-5 text-tradex-muted">
        SPL TradeX Pro · Secure account management
      </p>
    </div>
  );
}
