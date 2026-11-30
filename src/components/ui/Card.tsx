import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: 'article' | 'div';
  children: ReactNode;
}

export function Card({ as: Component = 'article', className = '', children, ...props }: CardProps) {
  return (
    <Component
      className={`rounded-2xl border border-slate-300 bg-surface dark:border-slate-800 dark:bg-slate-900 ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}
