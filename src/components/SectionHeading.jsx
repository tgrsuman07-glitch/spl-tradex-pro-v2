import React from "react";
import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="mb-6 flex min-w-0 flex-col justify-between gap-4 sm:mb-7 sm:flex-row sm:items-end">
      <div className="min-w-0">
        {eyebrow && (
          <div className="mb-2 flex items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-tradex-electric shadow-blue-glow" />
            <p className="text-[9px] font-black uppercase tracking-[.22em] text-tradex-electric sm:text-[10px]">{eyebrow}</p>
          </div>
        )}
        <h1 className="break-words text-2xl font-black tracking-tight text-tradex-text sm:text-3xl lg:text-[34px]">{title}</h1>
        {description && <p className="mt-2 max-w-2xl break-words text-xs leading-6 text-tradex-secondary sm:text-sm">{description}</p>}
        <div aria-hidden="true" className="mt-4 h-[2px] w-14 rounded-full bg-gradient-to-r from-tradex-electric via-tradex-blue to-transparent" />
      </div>
      {action && <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} className="w-fit max-w-full shrink-0">{action}</motion.div>}
    </div>
  );
}
