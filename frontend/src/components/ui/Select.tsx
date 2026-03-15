import type { SelectHTMLAttributes } from 'react';
import { cn } from '@/utils/classNames';

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={cn(
        'w-full rounded-3xl border border-ink/10 bg-white px-4 py-3 text-sm text-ink shadow-sm outline-none transition focus:border-coral focus:ring-2 focus:ring-coral/20',
        props.className,
      )}
    />
  );
}
