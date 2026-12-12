
import React from "react";
import {
  ClipboardList,
  ArrowUpRight,
  ArrowDownRight,
  Clock3,
  ShieldCheck,
  Search,
} from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading.jsx";

export default function OrdersPage() {
  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Trading activity"
        title="My Orders"
        description="Track your buy and sell orders in one place."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <ClipboardList className="text-blue-600" size={23} />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Total Orders
          </p>
          <h3 className="mt-2 text-2xl font-black text-slate-900">
            Not available
          </h3>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <Clock3 className="text-amber-600" size={23} />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Pending Orders
          </p>
          <h3 className="mt-2 text-2xl font-black text-slate-900">
            Not available
          </h3>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <ShieldCheck className="text-emerald-600" size={23} />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Executed Orders
          </p>
          <h3 className="mt-2 text-2xl font-black text-slate-900">
            Not available
          </h3>
        </div>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Order History
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your verified trading activity will appear here.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-500">
            <Search size={15} />
            Order records
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-100">
          <div className="grid grid-cols-3 gap-2 bg-slate-50 px-4 py-4 text-xs font-bold uppercase tracking-wide text-slate-500">
            <span>Order Type</span>
            <span>Instrument</span>
            <span>Status</span>
          </div>

          <div className="px-4 py-12 text-center">
            <ClipboardList
              size={34}
              className="mx-auto text-slate-300"
            />

            <h3 className="mt-4 font-bold text-slate-800">
              No order records available
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Orders will appear here after secure trading
              account and broker integration.
            </p>
          </div>
        </div>
      </motion.section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-3xl border border-emerald-100 bg-emerald-50/70 p-5">
          <div className="flex items-center gap-2">
            <ArrowUpRight size={20} className="text-emerald-700" />
            <h3 className="font-bold text-emerald-900">
              Buy Orders
            </h3>
          </div>
          <p className="mt-2 text-sm leading-6 text-emerald-800/80">
            Buy order details and execution status will be
            available after broker connection.
          </p>
        </div>

        <div className="rounded-3xl border border-rose-100 bg-rose-50/70 p-5">
          <div className="flex items-center gap-2">
            <ArrowDownRight size={20} className="text-rose-700" />
            <h3 className="font-bold text-rose-900">
              Sell Orders
            </h3>
          </div>
          <p className="mt-2 text-sm leading-6 text-rose-800/80">
            Sell order details and execution status will be
            available after broker connection.
          </p>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <ShieldCheck size={21} className="text-blue-600" />
          <h3 className="font-bold text-slate-900">
            Order Execution Security
          </h3>
        </div>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Orders must be validated and executed through an
          authorized broker. Order status and transaction
          records must be verified by the secure backend.
        </p>
      </section>
    </div>
  );
}
