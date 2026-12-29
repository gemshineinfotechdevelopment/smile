import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CalendarCheck, CheckCircle2, Clock, Sparkles, Users } from 'lucide-react';
import { motion } from 'motion/react';
import {
  HairlineRule,
  ImageCurtain,
  MaskedHeading,
} from '../components/MotionPrimitives';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { DURATION, EASE_CALM, EASE_SNAPPY } from '../motion/tokens';

export default function TherapiesPage() {
  const { lang, t } = useLanguage();
  const { therapies } = useSiteData();
  const { hash } = useLocation();
  const activeHash = hash.replace('#', '');
  const activePill = activeHash || therapies[0]?.id || '';

  useEffect(() => {
    if (activeHash) {
      const target = document.getElementById(activeHash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [activeHash]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: EASE_CALM }}
        className="max-w-3xl"
      >
        <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-gold-600 uppercase">
          <Sparkles className="h-4 w-4" />
          {lang === 'en' ? 'Natural & Drug-Free Healing' : 'இயற்கை மற்றும் பாதுகாப்பான சிகிச்சைகள்'}
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-forest-950 sm:text-4xl">
          <MaskedHeading immediate delay={0.08}>
            {lang === 'en' ? 'Our Specialized Therapies' : 'எங்கள் சிறப்பு சிகிச்சை முறைகள்'}
          </MaskedHeading>
        </h1>
        <p className="mt-3 text-base text-forest-900/75">
          {lang === 'en'
            ? 'Explore every healing modality offered at Smile Wellness Center, Sivakasi — from spine-aligning Chiropractic Therapy to ancient Raja Varma and targeted Scalp Acupuncture.'
            : 'சிவகாசி Smile Wellness Center-ல் வழங்கப்படும் கைரோபிராக்டிக், ஸ்கால்ப் அக்குபஞ்சர், ராஜ வர்மம், பாத அழுத்த சிகிச்சை மற்றும் பிற இயற்கை மருத்துவ முறைகளின் முழு விவரங்கள்.'}
        </p>
      </motion.div>

      {/* Quick Jump Pills with shared active indicator */}
      <div className="mt-8 flex flex-wrap gap-2">
        {therapies.map((therapy) => {
          const isSelected = activePill === therapy.id;
          return (
            <Link
              key={therapy.id}
              to={`#${therapy.id}`}
              className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                isSelected
                  ? 'text-gold-400'
                  : 'border border-forest-900/15 bg-white text-forest-900 hover:border-gold-500 hover:bg-gold-100/50'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="therapy-jump-pill"
                  transition={{ duration: 0.26, ease: EASE_SNAPPY }}
                  className="absolute inset-0 -z-10 rounded-full bg-forest-900 shadow-xs"
                />
              )}
              <span className="relative z-10">{t(therapy.name)}</span>
            </Link>
          );
        })}
      </div>

      <HairlineRule className="mt-8 bg-gold-500/30" />

      {/* Therapy Cards */}
      <div className="mt-8 space-y-10">
        {therapies.map((therapy, idx) => {
          const isFocused = activeHash === therapy.id;
          return (
            <article
              key={therapy.id}
              id={therapy.id}
              className={`scroll-mt-28 overflow-hidden rounded-3xl border bg-white shadow-sm transition-shadow duration-300 hover:shadow-md ${
                isFocused
                  ? 'border-gold-500 ring-2 ring-gold-400/30'
                  : 'border-forest-900/10'
              }`}
            >
              <div className="grid items-stretch border-b border-forest-900/10 bg-gradient-to-r from-forest-950 to-forest-800 text-white lg:grid-cols-12">
                <ImageCurtain className="relative aspect-video lg:col-span-5 lg:aspect-auto lg:min-h-[260px]">
                  <img
                    src={therapy.image}
                    alt={t(therapy.name)}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-forest-950/40" />
                </ImageCurtain>

                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold tracking-wider text-gold-400">
                            0{idx + 1}
                          </span>
                          {therapy.badge && (
                            <span
                              className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                                therapy.priorBookingRequired
                                  ? 'bg-amber-300 text-forest-950'
                                  : 'border border-gold-400/40 bg-gold-400/20 text-gold-400'
                              }`}
                            >
                              {t(therapy.badge)}
                            </span>
                          )}
                        </div>
                        <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                          {t(therapy.name)}
                        </h2>
                      </div>

                      <motion.div
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: DURATION.micro, ease: EASE_SNAPPY }}
                      >
                        <Link
                          to={`/book?therapy=${therapy.id}`}
                          className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-5 py-2.5 text-xs font-bold text-forest-950 transition-colors duration-200 hover:bg-gold-500 sm:text-sm"
                        >
                          <CalendarCheck className="h-4 w-4" />
                          <span>{lang === 'en' ? 'Book This Therapy' : 'பதிவு செய்ய'}</span>
                        </Link>
                      </motion.div>
                    </div>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream-100/90">
                      {t(therapy.whatIsIt)}
                    </p>
                  </div>
                </div>

                <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-2">
                  {/* Benefits */}
                  <div>
                    <h3 className="flex items-center gap-2 font-display text-lg font-bold text-forest-900">
                      <CheckCircle2 className="h-5 w-5 text-forest-700" />
                      <span>{lang === 'en' ? 'Key Benefits' : 'முக்கிய நன்மைகள்'}</span>
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {therapy.benefits.map((b, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-forest-900/85">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                          <span>{t(b)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Suitable For */}
                  <div>
                    <h3 className="flex items-center gap-2 font-display text-lg font-bold text-forest-900">
                      <Users className="h-5 w-5 text-forest-700" />
                      <span>
                        {lang === 'en'
                          ? 'Who Can Take It / Conditions'
                          : 'யார் எடுத்துக்கொள்ளலாம் / பயன்கள்'}
                      </span>
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {therapy.suitableFor.map((s, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-forest-900/85">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-700" />
                          <span>{t(s)}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-2">
                      {therapy.helpsWith.map((tag, i) => (
                        <span
                          key={i}
                          className="rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-800"
                        >
                          {t(tag)}
                        </span>
                      ))}
                    </div>

                    {therapy.priorBookingRequired && (
                      <p className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-gold-100 px-3 py-1.5 text-xs font-semibold text-gold-600">
                        <Clock className="h-3.5 w-3.5" />
                        {lang === 'en'
                          ? `Note: Prior appointment is required for ${t(therapy.name)} sessions.`
                          : `குறிப்பு: ${t(therapy.name)} சிகிச்சைக்கு முன்பதிவு அவசியம்.`}
                      </p>
                    )}
                  </div>
                </div>
              </article>
          );
        })}
      </div>
    </div>
  );
}
