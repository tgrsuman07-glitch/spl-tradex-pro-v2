import React from "react";
import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="mb-6 flex min-w-0 flex-col justify-between gap-4 sm:mb-7 sm:flex-row sm:items-end">
      <div className="min-w-0">
        {eyebrow && <div className="mb-2 flex items-center gap-2"><span className="h-2 w-2 shrink-0 rounded-full bg-[#18C8FF] shadow-[0_0_12px_#18C8FF]"/><p className="text-[10px] font-black uppercase tracking-[.22em] text-[#48D5FF] sm:text-xs">{eyebrow}</p></div>}
        <h1 className="break-words text-[27px] font-black tracking-tight text-white sm:text-3xl lg:text-[36px]">{title}</h1>
        {description && <p className="mt-2 max-w-2xl break-words text-xs leading-6 text-[#A9BCD5] sm:text-sm">{description}</p>}
        <div aria-hidden="true" className="mt-4 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#18C8FF] via-[#247BFF] to-transparent shadow-[0_0_12px_rgba(24,200,255,.45)]"/>
      </div>
      {action && <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} className="w-fit max-w-full shrink-0">{action}</motion.div>}
    </div>
  );
}
