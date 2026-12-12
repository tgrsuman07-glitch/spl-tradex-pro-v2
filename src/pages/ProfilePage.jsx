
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

export default function ProfilePage() {
  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Personal account"
        title="My Profile"
        description="View and manage your SPL TradeX Pro account."
      />

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 ring-4 ring-blue-50/70">
            <CircleUserRound size={43} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Account Profile
            </p>

            <h2 className="mt-2 text-xl font-extrabold text-slate-900">
              User Name
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Account details will appear after secure authentication.
            </p>
          </div>

          <div className="rounded-full bg-amber-50 px-4 py-2 text-xs font-bold text-amber-700">
            Profile connection pending
          </div>
        </div>
      </motion.section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-extrabold text-slate-900">
            Account Details
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Your account information and security options.
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          {profileItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4 py-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Icon size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-slate-800">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {item.description}
                  </p>
                </div>

                <ChevronRight
                  size={19}
                  className="shrink-0 text-slate-400"
                />
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="rounded-3xl border border-emerald-100 bg-emerald-50/70 p-5">
        <div className="flex items-center gap-3">
          <ShieldCheck size={21} className="text-emerald-700" />

          <h3 className="font-bold text-emerald-900">
            Account Protection
          </h3>
        </div>

        <p className="mt-2 text-sm leading-6 text-emerald-800/80">
          Your personal information must be accessed and updated
          through authenticated backend services with proper
          account permissions.
        </p>
      </section>
    </div>
  );
}
