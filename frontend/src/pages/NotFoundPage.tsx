import { EmptyState } from '@/components/shared/EmptyState';

export function NotFoundPage() {
  return (
    <div className="page-shell">
      <EmptyState title="Page not found" description="This route does not exist in the booking app." actionHref="/" actionLabel="Go home" />
    </div>
  );
}