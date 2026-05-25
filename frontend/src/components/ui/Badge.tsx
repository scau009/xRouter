import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'ghost';
  className?: string;
}

const variants: Record<string, string> = {
  primary: 'badge-primary',
  success: 'badge-success',
  warning: 'badge-warning',
  danger: 'badge-error',
  info: 'badge-info',
  ghost: 'badge-ghost',
};

export function Badge({ children, variant = 'primary', className = '' }: BadgeProps) {
  return (
    <span className={`badge badge-soft ${variants[variant] || variants.primary} ${className}`}>
      {children}
    </span>
  );
}
