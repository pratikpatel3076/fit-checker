import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'teal' | 'indigo' | 'coral' | 'emerald' | 'amber' | 'slate' | 'slm' | 'llm';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'teal',
  size = 'sm',
  className = ''
}) => {
  const variantStyles = {
    teal: 'bg-teal-500/10 text-teal-700 dark:text-teal-300 border-teal-500/20',
    indigo: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/20',
    coral: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20',
    amber: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20',
    slate: 'bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20',
    slm: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30 font-mono tracking-tight',
    llm: 'bg-purple-500/15 text-purple-800 dark:text-purple-300 border-purple-500/30 font-mono tracking-tight'
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 rounded-full',
    md: 'text-xs px-2.5 py-1 rounded-md'
  };

  return (
    <span
      className={`inline-flex items-center gap-1 font-medium border ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </span>
  );
};
