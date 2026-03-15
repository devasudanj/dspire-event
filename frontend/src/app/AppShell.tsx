import { Outlet } from 'react-router-dom';
import { Header } from '@/components/shared/Header';
import { Footer } from '@/components/shared/Footer';
import { ToastViewport } from '@/components/ui/Toast';

export function AppShell() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pb-20 pt-4 sm:pt-6">
        <Outlet />
      </main>
      <Footer />
      <ToastViewport />
    </div>
  );
}
