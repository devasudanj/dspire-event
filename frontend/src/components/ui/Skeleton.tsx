import { cn } from '@/utils/classNames';

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-3xl bg-ink/8', className)} />;
}
