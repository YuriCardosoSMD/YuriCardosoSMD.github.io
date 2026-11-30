import type { ReactNode } from 'react';

type TagVariant = 'default' | 'compact' | 'subtle' | 'outline';

interface TagProps {
  variant?: TagVariant;
  className?: string;
  children: ReactNode;
}

const variantStyles: Record<TagVariant, string> = {
  default: 'bg-surface px-3 py-1 text-sm font-semibold text-slate-900 dark:bg-slate-800 dark:text-slate-100',
  compact:
    'bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200',
  subtle:
    'bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-900 dark:bg-slate-800 dark:text-slate-100',
  outline: 'border border-current px-3 py-1 text-sm font-semibold',
};

export function Tag({ variant = 'default', className = '', children }: TagProps) {
  return (
    <span className={`rounded-full ${variantStyles[variant]} ${className}`.trim()}>{children}</span>
  );
}
