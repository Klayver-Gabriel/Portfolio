import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'accent' | 'outline' | 'muted';
  className?: string;
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const styles: Record<NonNullable<BadgeProps['variant']>, string> = {
    default:
      'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]',
    accent:
      'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] border border-[var(--accent-primary-border)]',
    outline:
      'bg-transparent text-[var(--text-secondary)] border border-[var(--border-strong)]',
    muted:
      'bg-[var(--status-planned-bg)] text-[var(--text-muted)] border border-transparent',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-0.5 text-xs font-medium tracking-tight ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
