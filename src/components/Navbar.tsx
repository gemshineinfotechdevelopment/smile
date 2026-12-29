import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CalendarCheck, Languages, MapPin, Menu, Phone, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import logoImg from '../assets/smile-logo.jpg';
import { useLanguage, type BiText } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { DURATION, EASE_CALM, EASE_SNAPPY } from '../motion/tokens';

const NAV_ITEMS: Array<{ to: string; label: BiText }> = [
  { to: '/', label: { en: 'Home', ta: 'முகப்பு' } },
  { to: '/therapies', label: { en: 'Therapies', ta: 'சிகிச்சைகள்' } },
  { to: '/conditions', label: { en: '30 Conditions', ta: '30 வலிகள்' } },
  { to: '/programs', label: { en: 'Programs', ta: 'நலத் திட்டங்கள்' } },
  { to: '/about', label: { en: 'About', ta: 'எங்களைப் பற்றி' } },
  { to: '/contact', label: { en: 'Contact', ta: 'தொடர்புக்கு' } },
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

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-gold-500/35 bg-cream-50/98 shadow-[0_8px_24px_-16px_rgba(6,40,21,0.35)] backdrop-blur-md'
          : 'border-b border-gold-500/20 bg-cream-50/92 backdrop-blur-sm'
      }`}
    >
      {/* Top Info Bar */}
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
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3 rounded-xl">
          <img
            src={logoImg}
            alt="Smile Wellness Center"
            className="h-12 w-12 rounded-full border-2 border-gold-500/60 object-cover shadow-sm transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
          <div>
            <span className="block font-display text-lg font-bold leading-tight text-forest-900 sm:text-xl">
              {t(clinicInfo.name)}
            </span>
            <span className="block text-[11px] font-medium tracking-wider text-gold-600 uppercase">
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
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            onClick={toggleLang}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: DURATION.micro }}
            aria-label="Toggle language"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-forest-900/20 bg-white px-3 py-1.5 text-xs font-semibold text-forest-900 shadow-xs transition-colors duration-200 hover:border-gold-500 hover:bg-gold-100/50"
          >
            <Languages className="h-3.5 w-3.5 text-forest-700" />
            <span className="relative inline-flex min-w-[3.1rem] justify-center overflow-hidden">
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

          <motion.div
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: DURATION.micro, ease: EASE_SNAPPY }}
            className="hidden sm:block"
          >
            <Link
              to="/book"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-forest-800 to-forest-900 px-4 py-2 text-sm font-semibold text-cream-50 shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <CalendarCheck className="h-4 w-4 text-gold-400" />
              <span>{lang === 'en' ? 'Book Now' : 'முன்பதிவு'}</span>
            </Link>
          </motion.div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex rounded-lg p-2 text-forest-900 transition-colors hover:bg-forest-100 lg:hidden"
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

      {/* Animated Mobile Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_CALM }}
            className="overflow-hidden border-t border-gold-500/20 bg-cream-50 lg:hidden"
          >
            <nav className="flex flex-col gap-1.5 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'bg-forest-900 text-cream-50'
                        : 'text-forest-900 hover:bg-forest-100'
                    }`
                  }
                >
                  {t(item.label)}
                </NavLink>
              ))}
              <Link
                to="/book"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-forest-900 px-4 py-2.5 text-sm font-semibold text-gold-400 transition-transform active:scale-[0.99]"
              >
                <CalendarCheck className="h-4 w-4" />
                <span>{lang === 'en' ? 'Book Appointment' : 'இன்றே பதிவு செய்யுங்கள்'}</span>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
