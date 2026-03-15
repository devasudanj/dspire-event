import type { InputHTMLAttributes } from 'react';
import { cn } from '@/utils/classNames';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  description?: string;
}

export function Checkbox({ label, description, className, ...props }: CheckboxProps) {
  return (
    <label className={cn('flex cursor-pointer gap-3 rounded-3xl border border-ink/10 bg-white p-4', className)}>
      <input
        {...props}
        type="checkbox"
        className="mt-1 h-5 w-5 rounded border-ink/20 text-coral focus:ring-coral"
      />
      <span>
        <span className="block text-sm font-semibold text-ink">{label}</span>
        {description ? <span className="mt-1 block text-xs text-ink/60">{description}</span> : null}
      </span>
    </label>
  );
}
