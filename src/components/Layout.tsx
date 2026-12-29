import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import FloatingContactBar from './FloatingContactBar';
import Footer from './Footer';
import Navbar from './Navbar';

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-cream-50 text-forest-950">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingContactBar />
    </div>
  );
}
