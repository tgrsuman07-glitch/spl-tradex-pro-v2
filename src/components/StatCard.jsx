import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Activity } from "lucide-react";

const tones = {
  blue: "border-blue-400/55 from-[#1264E9] via-[#0D2B67] to-[#091A3D] text-sky-200 shadow-[0_0_28px_rgba(36,123,255,.22)]",
  green: "border-emerald-400/55 from-[#00B978] via-[#07583F] to-[#06271F] text-emerald-200 shadow-[0_0_28px_rgba(0,240,160,.19)]",
  violet: "border-violet-400/55 from-[#7628D9] via-[#35136D] to-[#160D35] text-violet-200 shadow-[0_0_28px_rgba(166,77,255,.20)]",
  gold: "border-amber-300/55 from-[#B97819] via-[#54320D] to-[#211706] text-amber-200 shadow-[0_0_28px_rgba(255,194,71,.18)]",
};

export default function StatCard({ title, value, change, positive, icon: Icon, description, tone = "blue" }) {
  return (
    <motion.div
      initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} whileHover={{y:-4,scale:1.012}}
      transition={{duration:.25}}
      className={`group relative min-w-0 overflow-hidden rounded-[22px] border bg-gradient-to-br p-4 shadow-[0_16px_38px_rgba(0,0,0,.32)] transition sm:rounded-[25px] sm:p-5 ${tones[tone] || tones.blue}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/20 blur-3xl opacity-30 transition group-hover:opacity-50"/>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"/>
      <div className="relative flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] font-bold tracking-wide text-white/80 sm:text-xs">{title}</p>
          <h3 className="mt-3 break-words text-xl font-black tracking-tight text-white sm:text-[27px]">{value}</h3>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-white/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_0_18px_rgba(255,255,255,.10)]">
          {Icon ? <Icon size={22} strokeWidth={2.1}/> : <Activity size={22}/>}
        </span>
      </div>
      <div className="relative my-3 h-px bg-gradient-to-r from-white/35 via-white/10 to-transparent"/>
      <div className="relative flex min-w-0 flex-wrap items-center gap-2">
        {change && <span className={`inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/20 px-2.5 py-1 text-[11px] font-extrabold text-white`}>{positive?<ArrowUpRight size={13}/>:<ArrowDownRight size={13}/>} {change}</span>}
        {description && <p className="min-w-0 break-words text-[11px] leading-4 text-white/65 sm:text-[11px]">{description}</p>}
      </div>
    </motion.div>
  );
}
