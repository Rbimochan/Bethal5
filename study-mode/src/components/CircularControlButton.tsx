import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface CircularControlButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isActive?: boolean;
}

export function CircularControlButton({
  children,
  variant = 'primary',
  size = 'md',
  isActive = false,
  className,
  ...props
}: CircularControlButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center rounded-full transition-all duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 active:scale-95';

  const variants = {
    primary: 'bg-primary text-surface hover:bg-gray-800 shadow-sm border border-transparent',
    secondary: 'bg-surface text-primary border border-border hover:bg-highlight shadow-sm',
    danger: 'bg-red-500 text-surface hover:bg-red-600 shadow-sm',
    ghost: 'bg-transparent text-secondary hover:bg-highlight hover:text-primary',
  };

  const activeVariants = {
    primary: 'bg-accent text-surface border-transparent',
    secondary: 'bg-highlight text-primary border-primary',
    danger: 'bg-red-600 text-surface',
    ghost: 'bg-highlight text-primary',
  };

  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg',
  };

  return (
    <button
      className={twMerge(
        clsx(
          baseClasses,
          isActive ? activeVariants[variant] : variants[variant],
          sizes[size],
          className
        )
      )}
      {...props}
    >
      {children}
    </button>
  );
}
