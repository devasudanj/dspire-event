import { type ToastState, useToastStore } from '@/app/toastStore';

export function ToastViewport() {
  const items = useToastStore((state: ToastState) => state.items);

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-50 flex w-[min(100%,22rem)] flex-col gap-3">
      {items.map((item) => (
        <div key={item.id} className="rounded-3xl bg-ink px-4 py-3 text-white shadow-2xl">
          <p className="text-sm font-semibold">{item.title}</p>
          {item.description ? <p className="mt-1 text-xs text-white/75">{item.description}</p> : null}
        </div>
      ))}
    </div>
  );
}
