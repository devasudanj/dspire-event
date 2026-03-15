import type { InputHTMLAttributes } from 'react';
import { cn } from '@/utils/classNames';

interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  description?: string;
}

export function Toggle({ label, description, className, ...props }: ToggleProps) {
  return (
    <label className={cn('flex items-center justify-between gap-4 rounded-3xl border border-ink/10 bg-white p-4', className)}>
      <span>
        <span className="block text-sm font-semibold text-ink">{label}</span>
        {description ? <span className="mt-1 block text-xs text-ink/60">{description}</span> : null}
      </span>
      <span className="relative inline-flex h-7 w-12 items-center">
        <input {...props} type="checkbox" className="peer sr-only" />
        <span className="absolute inset-0 rounded-full bg-ink/15 transition peer-checked:bg-coral" />
        <span className="absolute left-1 h-5 w-5 rounded-full bg-white transition peer-checked:left-6" />
      </span>
    </label>
  );
}
