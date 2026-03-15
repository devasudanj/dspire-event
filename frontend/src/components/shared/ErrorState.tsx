import { Button } from '@/components/ui/Button';

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="rounded-[2rem] border border-coral/25 bg-white p-8 text-center shadow-lift">
      <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-ink">Something went wrong</h3>
      <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-ink/65">{message}</p>
      {onRetry ? (
        <div className="mt-6">
          <Button onClick={onRetry}>Try again</Button>
        </div>
      ) : null}
    </div>
  );
}
