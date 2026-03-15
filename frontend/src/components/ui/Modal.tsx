import type { PropsWithChildren } from 'react';
import { Button } from '@/components/ui/Button';

interface ModalProps {
  open: boolean;
  title: string;
  description?: string;
  onClose: () => void;
}

export function Modal({ open, title, description, onClose, children }: PropsWithChildren<ModalProps>) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-ink/40 p-4 sm:items-center sm:justify-center">
      <div className="w-full max-w-lg rounded-[2rem] bg-white p-6 shadow-2xl">
        <div className="mb-4">
          <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-ink">{title}</h3>
          {description ? <p className="mt-2 text-sm text-ink/70">{description}</p> : null}
        </div>
        <div>{children}</div>
        <div className="mt-6">
          <Button onClick={onClose} fullWidth>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
