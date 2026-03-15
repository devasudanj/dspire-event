import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export function EmptyState({ title, description, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <div className="rounded-[2rem] border border-dashed border-ink/15 bg-white/70 p-8 text-center">
      <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-ink">{title}</h3>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-ink/65">{description}</p>
      {actionLabel && actionHref ? (
        <div className="mt-6">
          <Link to={actionHref}>
            <Button>{actionLabel}</Button>
          </Link>
        </div>
      ) : null}
    </div>
  );
}
