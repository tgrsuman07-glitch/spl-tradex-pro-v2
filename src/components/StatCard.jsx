import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Activity } from "lucide-react";

export default function StatCard({ title, value, change, positive, icon: Icon, description }) {
  return (
    <motion.div
      initial={{opacity:0,y:12}}
      animate={{opacity:1,y:0}}
      whileHover={{y:-3}}
      transition={{duration:.24}}
      className="group relative min-w-0 overflow-hidden rounded-[21px] border border-white/[.09] bg-[linear-gradient(145deg,rgba(18,38,62,.96),rgba(9,20,36,.98))] p-4 shadow-[0_14px_36px_rgba(0,0,0,.25)] transition-colors duration-300 hover:border-sky-300/30 sm:rounded-[24px] sm:p-5"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-sky-400/[.08] blur-3xl transition group-hover:bg-sky-400/[.14]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -left-10 h-28 w-28 rounded-full bg-emerald-400/[.05] blur-3xl" />
      <div className="relative flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] font-semibold tracking-wide text-slate-400 sm:text-xs">{title}</p>
          <h3 className="mt-4 break-words text-xl font-black tracking-tight text-white sm:text-2xl">{value}</h3>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-sky-300/20 bg-sky-400/10 text-sky-300 transition group-hover:border-sky-300/40 group-hover:shadow-[0_0_20px_rgba(39,191,255,.12)]">
          {Icon ? <Icon size={21} strokeWidth={1.9} /> : <Activity size={21} />}
        </span>
      </div>
      <div className="relative my-4 h-px bg-gradient-to-r from-white/10 via-white/[.04] to-transparent" />
      <div className="relative flex min-w-0 flex-wrap items-center gap-2">
        {change && <span className={`inline-flex max-w-full items-center gap-1 rounded-full border px-2.5 py-1 text-[9px] font-bold sm:text-[10px] ${positive?"border-emerald-400/20 bg-emerald-400/10 text-emerald-300":"border-rose-400/20 bg-rose-400/10 text-rose-300"}`}>{positive?<ArrowUpRight size={13}/>:<ArrowDownRight size={13}/>}<span className="truncate">{change}</span></span>}
        {description && <p className="min-w-0 break-words text-[9px] leading-5 text-slate-500 sm:text-[10px]">{description}</p>}
      </div>
    </motion.div>
  );
}
