import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';
import { cn } from '@/utils/classNames';

type Variant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  fullWidth?: boolean;
}

export function Button({ children, className, variant = 'primary', fullWidth, ...props }: PropsWithChildren<ButtonProps>) {
  const variants: Record<Variant, string> = {
    primary: 'bg-coral text-white hover:bg-coral/90',
    secondary: 'bg-ink text-white hover:bg-ink/90',
    ghost: 'bg-white text-ink hover:bg-white/80',
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-coral/50 disabled:cursor-not-allowed disabled:opacity-60',
        variants[variant],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
