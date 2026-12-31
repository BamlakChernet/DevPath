import { Outlet } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

/**
 * Main application layout — used for all authenticated/in-app routes.
 * Includes the full app header with navigation and the site footer.
 */
export default function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 sm:px-6 py-8 max-w-7xl" id="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
