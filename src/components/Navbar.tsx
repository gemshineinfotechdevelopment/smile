import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Home,
  Info,
  Languages,
  Layers,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import BrandLogo from './BrandLogo';
import { useLanguage, type BiText } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { DURATION, EASE_CALM, EASE_SNAPPY } from '../motion/tokens';

const NAV_ITEMS: Array<{
  to: string;
  label: BiText;
  icon: typeof Home;
}> = [
  { to: '/', label: { en: 'Home', ta: 'முகப்பு' }, icon: Home },
  { to: '/therapies', label: { en: 'Therapies', ta: 'சிகிச்சைகள்' }, icon: Sparkles },
  { to: '/conditions', label: { en: 'Conditions', ta: 'வலிகள்' }, icon: Stethoscope },
  { to: '/programs', label: { en: 'Programs', ta: 'நலத் திட்டங்கள்' }, icon: Layers },
  { to: '/about', label: { en: 'About', ta: 'எங்களைப் பற்றி' }, icon: Info },
  { to: '/contact', label: { en: 'Contact', ta: 'தொடர்புக்கு' }, icon: MapPin },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, toggleLang, t } = useLanguage();
  const { clinicInfo } = useSiteData();
  const { pathname } = useLocation();

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 24);
  });

  // Lock background scroll & close on Escape while mobile sidebar is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-gold-500/35 bg-cream-50/98 shadow-[0_8px_24px_-16px_rgba(6,40,21,0.35)] backdrop-blur-md'
          : 'border-b border-gold-500/20 bg-cream-50/92 backdrop-blur-sm'
      }`}
    >
      {/* Top Info Bar (Desktop only) */}
      <div className="hidden bg-forest-950 text-cream-50 sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-cream-100/90">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-400" />
            <span>{t(clinicInfo.address)}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden text-gold-400 lg:inline">{t(clinicInfo.motto)}</span>
            <a
              href={clinicInfo.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-gold-400 transition-colors duration-200 hover:text-gold-100"
            >
              <Phone className="h-3.5 w-3.5" />
              {clinicInfo.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3 lg:px-8">
        <Link
          to="/"
          className="group flex min-w-0 flex-1 items-center gap-2 rounded-xl sm:flex-initial sm:gap-3"
        >
          <BrandLogo
            alt="Smile Wellness Center"
            borderClassName="border-2 border-gold-500/60"
            className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
          <div className="min-w-0">
            <span className="block font-display text-[15px] font-bold leading-tight text-forest-900 sm:text-xl">
              {t(clinicInfo.name)}
            </span>
            <span className="block text-[9px] font-medium tracking-wider text-gold-600 uppercase sm:text-[11px]">
              {t(clinicInfo.motto)}
            </span>
          </div>
        </Link>

        {/* Desktop Links with shared layout active indicator */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.to === '/' ? pathname === '/' : pathname.startsWith(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-cream-50'
                    : 'text-forest-900/80 hover:bg-forest-100/70 hover:text-forest-900'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ duration: 0.28, ease: EASE_SNAPPY }}
                    className="absolute inset-0 -z-10 rounded-lg bg-forest-900 shadow-xs"
                  />
                )}
                <span className="relative z-10">{t(item.label)}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <motion.button
            type="button"
            onClick={toggleLang}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: DURATION.micro }}
            aria-label="Toggle language"
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-forest-900/20 bg-white px-2.5 py-1 text-[11px] font-semibold text-forest-900 shadow-xs transition-colors duration-200 hover:border-gold-500 hover:bg-gold-100/50 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs"
          >
            <Languages className="h-3.5 w-3.5 shrink-0 text-forest-700" />
            <span className="relative inline-flex min-w-[2.6rem] justify-center overflow-hidden sm:min-w-[3.1rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={lang}
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{ duration: 0.16, ease: EASE_SNAPPY }}
                >
                  {lang === 'en' ? 'தமிழ்' : 'English'}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex cursor-pointer rounded-lg p-1.5 text-forest-900 transition-colors hover:bg-forest-100 sm:p-2 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </motion.button>
        </div>
      </div>

      {/* Subtle gold scroll-progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-gradient-to-r from-gold-600 via-gold-400 to-gold-500"
      />

      {/* Mobile Slide-In Sidebar Drawer (portaled to body so header blur never clips it) */}
      {createPortal(
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="mobile-sidebar-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: EASE_CALM }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-forest-950/60 backdrop-blur-xs lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
            >
              <motion.aside
                key="mobile-sidebar-panel"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.28, ease: EASE_CALM }}
                onClick={(e) => e.stopPropagation()}
                className="ml-auto flex h-full w-72 max-w-[82vw] flex-col justify-between bg-forest-950 text-cream-50 shadow-2xl"
              >
                <div>
                  {/* Sidebar Header */}
                  <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <BrandLogo
                        alt="Smile Wellness Center"
                        sizePx={40}
                        mobileScale={1}
                        borderClassName="border-2 border-gold-400"
                      />
                      <div className="min-w-0">
                        <span className="block font-display text-sm font-bold leading-tight text-white">
                          {t(clinicInfo.name)}
                        </span>
                        <span className="block text-[9px] font-medium tracking-wider text-gold-400 uppercase">
                          {t(clinicInfo.motto)}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMobileOpen(false)}
                      aria-label="Close menu"
                      className="shrink-0 cursor-pointer rounded-lg p-1.5 text-cream-100/80 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Sidebar Links */}
                  <nav className="flex flex-col gap-1 p-4" aria-label="Mobile navigation">
                    {NAV_ITEMS.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === '/'}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                            isActive
                              ? 'bg-forest-800 text-gold-400 shadow-xs'
                              : 'text-cream-100/85 hover:bg-white/10 hover:text-white'
                          }`
                        }
                      >
                        <item.icon className="h-4 w-4 shrink-0" />
                        <span>{t(item.label)}</span>
                      </NavLink>
                    ))}
                  </nav>
                </div>

                {/* Sidebar Footer */}
                <div className="space-y-3 border-t border-white/10 p-4">
                  <button
                    type="button"
                    onClick={toggleLang}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-cream-100 transition-colors hover:bg-white/10"
                  >
                    <Languages className="h-4 w-4 text-gold-400" />
                    <span>{lang === 'en' ? 'தமிழ்-ல் பார்க்க' : 'View in English'}</span>
                  </button>

                  <p className="text-center text-[11px] text-gold-400/90">
                    {t(clinicInfo.motto)}
                  </p>
                </div>
              </motion.aside>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </header>
  );
}
