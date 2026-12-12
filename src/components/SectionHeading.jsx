
import React from "react";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}) {
  return (
    <div className="mb-6 flex min-w-0 flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="min-w-0">
        {eyebrow && (
          <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-tradex-electric sm:text-xs">
            {eyebrow}
          </p>
        )}

        <h2 className="break-words text-xl font-extrabold tracking-tight text-white sm:text-2xl lg:text-3xl">
          {title}
        </h2>

        {description && (
          <p className="mt-2 max-w-2xl text-xs leading-6 text-tradex-secondary sm:text-sm">
            {description}
          </p>
        )}
      </div>

      {action && (
        <div className="w-fit max-w-full shrink-0">
          {action}
        </div>
      )}
    </div>
  );
}
