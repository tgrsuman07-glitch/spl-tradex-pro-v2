
import React from "react";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}) {
  return (
    <div className="mb-6 flex min-w-0 flex-col justify-between gap-4 sm:mb-7 sm:flex-row sm:items-end">
      {/* Heading Content */}
      <div className="min-w-0">
        {eyebrow && (
          <div className="mb-2 flex items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-tradex-electric shadow-blue-glow" />

            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-tradex-electric sm:text-xs">
              {eyebrow}
            </p>
          </div>
        )}

        <h2 className="break-words text-xl font-black tracking-tight text-tradex-text sm:text-2xl lg:text-3xl">
          {title}
        </h2>

        {description && (
          <p className="mt-2 max-w-2xl break-words text-xs leading-6 text-tradex-secondary sm:text-sm">
            {description}
          </p>
        )}

        <div
          aria-hidden="true"
          className="mt-4 h-[2px] w-12 rounded-full bg-gradient-to-r from-tradex-electric to-tradex-blue"
        />
      </div>

      {/* Optional Action */}
      {action && (
        <div className="w-fit max-w-full shrink-0">
          {action}
        </div>
      )}
    </div>
  );
}
