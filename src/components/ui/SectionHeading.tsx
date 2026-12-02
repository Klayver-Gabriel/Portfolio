import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
  id,
}: SectionHeadingProps) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="font-mono mb-2 text-xs font-medium uppercase tracking-widest text-[var(--accent-primary)]">
            {eyebrow}
          </p>
        )}
        <h2
          id={id}
          className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
        >
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
