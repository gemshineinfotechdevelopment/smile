import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  Database,
  ExternalLink,
  Info,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import BrandLogo from '../components/BrandLogo';
import { useSiteData } from '../context/SiteDataContext';
import { EASE_CALM } from '../motion/tokens';
import { useAdmin } from './AdminContext';
import AdminLoginPage from './AdminLoginPage';

const ADMIN_LINKS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/therapies', label: 'Therapies', icon: Sparkles, end: false },
  { to: '/admin/conditions', label: 'Conditions', icon: Stethoscope, end: false },
  { to: '/admin/programs', label: 'Programs', icon: Layers, end: false },
  { to: '/admin/about', label: 'About Page', icon: Info, end: false },
  { to: '/admin/settings', label: 'Settings', icon: Settings, end: false },
];

export default function AdminLayout() {
  const { isAuthenticated, logout } = useAdmin();
  const { dbConnected } = useSiteData();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!sidebarOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [sidebarOpen]);

  if (!isAuthenticated) {
    return <AdminLoginPage />;
  }

  return (
    <div className="min-h-screen bg-cream-50 text-forest-950">
      {/* Desktop Truly Fixed Left Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col justify-between overflow-y-auto border-r border-gold-500/20 bg-forest-950 text-cream-50 lg:flex">
        <div>
          <div className="flex items-center gap-3 border-b border-white/10 px-5 py-5">
            <BrandLogo
              alt="Smile Wellness Center"
              sizePx={40}
              mobileScale={1}
              borderClassName="border border-gold-400"
            />
            <div className="min-w-0">
              <p className="font-display text-base font-bold text-white">Smile Admin</p>
              <p className="text-[11px] text-gold-400">Wellness Control</p>
            </div>
          </div>

          <nav className="space-y-1 p-4" aria-label="Admin navigation">
            {ADMIN_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-forest-800 text-gold-400 shadow-xs'
                      : 'text-cream-100/80 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <item.icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="space-y-3 border-t border-white/10 p-4">
          <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-xs">
            <Database
              className={`h-3.5 w-3.5 shrink-0 ${
                dbConnected ? 'text-emerald-400' : 'text-amber-300'
              }`}
            />
            <span className="text-cream-100/80">
              {dbConnected ? 'MongoDB Atlas Live' : 'Local Preview Mode'}
            </span>
          </div>

          <Link
            to="/"
            className="flex items-center justify-between rounded-xl border border-white/15 px-3.5 py-2 text-xs font-semibold text-cream-100 transition-colors hover:bg-white/10"
          >
            <span>View Live Site</span>
            <ExternalLink className="h-3.5 w-3.5 text-gold-400" />
          </Link>

          <button
            type="button"
            onClick={logout}
            className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-red-200 transition-colors hover:bg-red-500/15"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area (offset by fixed sidebar width on desktop) */}
      <div className="flex min-h-screen min-w-0 flex-1 flex-col lg:pl-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-forest-900/10 bg-white/95 px-4 py-3 backdrop-blur-sm sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="shrink-0 cursor-pointer rounded-lg p-2 text-forest-900 hover:bg-forest-100 lg:hidden"
              aria-label="Open admin sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <BrandLogo
              alt="Smile Wellness Center"
              sizePx={32}
              mobileScale={1}
              borderClassName="border border-gold-500/60"
              className="lg:hidden"
            />
            <span className="truncate font-display text-base font-bold text-forest-950 sm:text-lg">
              Smile Wellness — Admin
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span
              className={`hidden rounded-full px-3 py-1 text-xs font-semibold sm:inline-flex ${
                dbConnected
                  ? 'bg-emerald-50 text-emerald-800'
                  : 'bg-amber-50 text-amber-800'
              }`}
            >
              {dbConnected ? 'MongoDB Atlas Connected' : 'Local Preview (DB Offline)'}
            </span>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-forest-900/15 px-3 py-1.5 text-xs font-semibold text-forest-900 hover:bg-forest-50 lg:hidden"
            >
              <span>Site</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile Slide-In Left Sidebar Drawer */}
      {createPortal(
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              key="admin-mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_CALM }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-50 bg-forest-950/60 backdrop-blur-xs lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Admin sidebar menu"
            >
              <motion.aside
                key="admin-mobile-panel"
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ duration: 0.26, ease: EASE_CALM }}
                onClick={(e) => e.stopPropagation()}
                className="flex h-full w-64 max-w-[82vw] flex-col justify-between bg-forest-950 text-cream-50 shadow-2xl"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                    <div className="flex items-center gap-2.5">
                      <BrandLogo
                        alt="Smile Wellness Center"
                        sizePx={36}
                        mobileScale={1}
                        borderClassName="border border-gold-400"
                      />
                      <div>
                        <p className="font-display text-sm font-bold text-white">Smile Admin</p>
                        <p className="text-[10px] text-gold-400">Wellness Control</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSidebarOpen(false)}
                      aria-label="Close sidebar"
                      className="cursor-pointer rounded-lg p-1.5 text-cream-100/80 hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <nav className="space-y-1 p-4" aria-label="Mobile admin navigation">
                    {ADMIN_LINKS.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        onClick={() => setSidebarOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                            isActive
                              ? 'bg-forest-800 text-gold-400'
                              : 'text-cream-100/85 hover:bg-white/10'
                          }`
                        }
                      >
                        <item.icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </NavLink>
                    ))}
                  </nav>
                </div>

                <div className="space-y-2.5 border-t border-white/10 p-4">
                  <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-xs">
                    <Database
                      className={`h-3.5 w-3.5 shrink-0 ${
                        dbConnected ? 'text-emerald-400' : 'text-amber-300'
                      }`}
                    />
                    <span className="text-cream-100/80">
                      {dbConnected ? 'MongoDB Atlas Live' : 'Local Preview Mode'}
                    </span>
                  </div>

                  <Link
                    to="/"
                    onClick={() => setSidebarOpen(false)}
                    className="flex items-center justify-between rounded-xl border border-white/15 px-3.5 py-2 text-xs font-semibold text-cream-100 hover:bg-white/10"
                  >
                    <span>View Live Site</span>
                    <ExternalLink className="h-3.5 w-3.5 text-gold-400" />
                  </Link>

                  <button
                    type="button"
                    onClick={logout}
                    className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-red-200 hover:bg-red-500/15"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </motion.aside>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
