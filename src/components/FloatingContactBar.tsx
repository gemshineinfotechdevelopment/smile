import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { EASE_CALM } from '../motion/tokens';

export default function FloatingContactBar() {
  const { lang } = useLanguage();
  const { clinicInfo } = useSiteData();
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const isHome = pathname === '/';
  const [pastHero, setPastHero] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setPastHero(latest > 260);
  });

  const visible = !isHome || pastHero;

  return (
    <motion.div
      initial={false}
      animate={{ y: visible ? '0%' : '105%' }}
      transition={{ duration: 0.28, ease: EASE_CALM }}
      aria-hidden={!visible}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gold-500/30 bg-forest-950/95 px-3 py-2 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={clinicInfo.phoneHref}
          tabIndex={visible ? 0 : -1}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-forest-800 px-2 py-2 text-xs font-semibold text-white transition-transform duration-150 active:scale-[0.97]"
        >
          <Phone className="h-3.5 w-3.5 text-gold-400" />
          <span>{lang === 'en' ? 'Call' : 'அழைக்க'}</span>
        </a>

        <a
          href={clinicInfo.whatsappHref}
          target="_blank"
          rel="noreferrer"
          tabIndex={visible ? 0 : -1}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-2 py-2 text-xs font-semibold text-white transition-transform duration-150 active:scale-[0.97]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp</span>
        </a>

        <Link
          to="/book"
          tabIndex={visible ? 0 : -1}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-gold-500 px-2 py-2 text-xs font-bold text-forest-950 transition-transform duration-150 active:scale-[0.97]"
        >
          <CalendarCheck className="h-3.5 w-3.5" />
          <span>{lang === 'en' ? 'Book' : 'முன்பதிவு'}</span>
        </Link>
      </div>
    </motion.div>
  );
}
