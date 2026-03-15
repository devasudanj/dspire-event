import { create } from 'zustand';

export interface ToastItem {
  id: number;
  title: string;
  description?: string;
}

export interface ToastState {
  items: ToastItem[];
  push: (item: Omit<ToastItem, 'id'>) => void;
  dismiss: (id: number) => void;
}

export const useToastStore = create<ToastState>((set, get) => ({
  items: [],
  push: (item) => {
    const next = { ...item, id: Date.now() };
    set({ items: [...get().items, next] });
    window.setTimeout(() => get().dismiss(next.id), 3200);
  },
  dismiss: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
}));
