import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles, Users, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  HairlineRule,
  ImageCurtain,
  MaskedHeading,
} from '../components/MotionPrimitives';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData, type ManagedTherapy } from '../context/SiteDataContext';
import { EASE_CALM, EASE_SNAPPY } from '../motion/tokens';

export default function TherapiesPage() {
  const { lang, t } = useLanguage();
  const { therapies, conditions } = useSiteData();
  const { hash } = useLocation();
  const activeHash = hash.replace('#', '');
  const activePill = activeHash || therapies[0]?.id || '';
  const [selectedTherapy, setSelectedTherapy] = useState<ManagedTherapy | null>(null);

  useEffect(() => {
    if (activeHash) {
      const target = document.getElementById(activeHash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [activeHash]);

  useEffect(() => {
    if (!selectedTherapy) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedTherapy(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedTherapy]);

  const relatedConditions = useMemo(() => {
    if (!selectedTherapy) return [];
    return conditions.filter((c) =>
      c.recommendedTherapies.includes(selectedTherapy.id)
    );
  }, [selectedTherapy, conditions]);

  const selectedIndex = useMemo(() => {
    if (!selectedTherapy) return -1;
    return therapies.findIndex((item) => item.id === selectedTherapy.id);
  }, [selectedTherapy, therapies]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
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
        <h1 className="mt-2 font-display text-2xl font-bold text-forest-950 sm:text-4xl">
          <MaskedHeading immediate delay={0.08}>
            {lang === 'en' ? 'Our Specialized Therapies' : 'எங்கள் சிறப்பு சிகிச்சை முறைகள்'}
          </MaskedHeading>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-forest-900/75 sm:text-base">
          {lang === 'en'
            ? 'Explore every healing modality offered at Smile Wellness Center, Sivakasi — tap any therapy to view complete details, benefits, and related conditions.'
            : 'சிவகாசி Smile Wellness Center-ல் வழங்கப்படும் இயற்கை சிகிச்சை முறைகளின் முழு விவரங்கள், நன்மைகள் மற்றும் தொடர்புடைய வலிகளைப் பார்க்க கிளிக் செய்யுங்கள்.'}
        </p>
      </motion.div>

      {/* Quick Jump Pills (horizontal swipe strip on mobile, wrap on desktop) */}
      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1 sm:mt-8 sm:flex-wrap sm:overflow-visible sm:pb-0">
        {therapies.map((therapy) => {
          const isSelected = activePill === therapy.id;
          return (
            <Link
              key={therapy.id}
              to={`#${therapy.id}`}
              className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200 ${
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
      <div className="mt-8 space-y-8">
        {therapies.map((therapy, idx) => {
          const isFocused = activeHash === therapy.id;
          return (
            <article
              key={therapy.id}
              id={therapy.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedTherapy(therapy)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedTherapy(therapy);
                }
              }}
              className={`group cursor-pointer scroll-mt-28 overflow-hidden rounded-3xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-gold-500 ${
                isFocused
                  ? 'border-gold-500 ring-2 ring-gold-400/30'
                  : 'border-forest-900/10 hover:border-gold-500/50'
              }`}
            >
              <div className="grid items-stretch border-b border-forest-900/10 bg-gradient-to-r from-forest-950 to-forest-800 text-white lg:grid-cols-12">
                <ImageCurtain className="relative aspect-video lg:col-span-5 lg:aspect-auto lg:min-h-[260px]">
                  <img
                    src={therapy.image}
                    alt={t(therapy.name)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-forest-950/40" />
                </ImageCurtain>

                <div className="flex flex-col justify-center p-5 sm:p-8 lg:col-span-7">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold tracking-wider text-gold-400">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        {therapy.badge && (
                          <span
                            className={`rounded-full px-3 py-0.5 text-xs font-semibold ${
                              therapy.highlight
                                ? 'bg-amber-300 text-forest-950'
                                : 'border border-gold-400/40 bg-gold-400/20 text-gold-400'
                            }`}
                          >
                            {t(therapy.badge)}
                          </span>
                        )}
                      </div>
                      <h2 className="mt-2 font-display text-xl font-bold sm:text-3xl">
                        {t(therapy.name)}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedTherapy(therapy);
                      }}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-gold-400 px-4 py-2 text-xs font-bold text-forest-950 shadow-sm transition-colors hover:bg-gold-500"
                    >
                      <span>{lang === 'en' ? 'View Details' : 'விவரம் பார்க்க'}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>

                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream-100/90">
                    {t(therapy.whatIsIt)}
                  </p>
                </div>
              </div>

              <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-2">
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
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Therapy Detail Modal (portaled to body so PageTransition transforms never clip it) */}
      {createPortal(
        <AnimatePresence>
          {selectedTherapy && (
            <motion.div
              key="therapy-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_CALM }}
              onClick={() => setSelectedTherapy(null)}
              className="fixed inset-0 z-50 flex items-end justify-center bg-forest-950/70 p-0 backdrop-blur-xs sm:items-center sm:p-4"
              role="dialog"
              aria-modal="true"
              aria-labelledby="therapy-modal-title"
            >
              <motion.div
                key={selectedTherapy.id}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.98 }}
                transition={{ duration: 0.25, ease: EASE_CALM }}
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-cream-50 shadow-2xl sm:rounded-3xl"
              >
                {/* Image Header */}
                <div className="relative h-48 shrink-0 overflow-hidden bg-forest-950 sm:h-56">
                  <img
                    src={selectedTherapy.image}
                    alt={t(selectedTherapy.name)}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/55 to-forest-950/20" />

                  <button
                    type="button"
                    onClick={() => setSelectedTherapy(null)}
                    aria-label="Close details"
                    className="absolute top-4 right-4 cursor-pointer rounded-full bg-forest-950/70 p-2 text-cream-50 backdrop-blur-xs transition-colors hover:bg-forest-900"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
                    <div className="flex flex-wrap items-center gap-2">
                      {selectedIndex >= 0 && (
                        <span className="rounded-full bg-gold-400 px-2.5 py-0.5 text-[11px] font-bold text-forest-950">
                          {String(selectedIndex + 1).padStart(2, '0')}
                        </span>
                      )}
                      {selectedTherapy.badge && (
                        <span className="rounded-full border border-gold-400/50 bg-forest-950/70 px-2.5 py-0.5 text-[11px] font-semibold text-gold-400 backdrop-blur-xs">
                          {t(selectedTherapy.badge)}
                        </span>
                      )}
                    </div>
                    <h2
                      id="therapy-modal-title"
                      className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
                    >
                      {t(selectedTherapy.name)}
                    </h2>
                    <p className="mt-0.5 text-xs text-cream-100/80">
                      {lang === 'en' ? selectedTherapy.name.ta : selectedTherapy.name.en}
                    </p>
                  </div>
                </div>

                {/* Scrollable Body */}
                <div className="no-scrollbar flex-1 space-y-6 overflow-y-auto p-5 sm:p-7">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-gold-600 uppercase">
                      {lang === 'en' ? 'About This Therapy' : 'இந்த சிகிச்சை பற்றி'}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-forest-900/85 sm:text-base">
                      {t(selectedTherapy.whatIsIt)}
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="rounded-2xl border border-forest-900/10 bg-white p-5 shadow-2xs">
                      <h3 className="flex items-center gap-2 font-display text-base font-bold text-forest-950">
                        <CheckCircle2 className="h-4 w-4 text-forest-700" />
                        <span>{lang === 'en' ? 'Key Benefits' : 'முக்கிய நன்மைகள்'}</span>
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {selectedTherapy.benefits.map((b, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs leading-relaxed text-forest-900/85 sm:text-sm"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                            <span>{t(b)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-forest-900/10 bg-white p-5 shadow-2xs">
                      <h3 className="flex items-center gap-2 font-display text-base font-bold text-forest-950">
                        <Users className="h-4 w-4 text-forest-700" />
                        <span>
                          {lang === 'en'
                            ? 'Who Can Take It'
                            : 'யார் எடுத்துக்கொள்ளலாம்'}
                        </span>
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {selectedTherapy.suitableFor.map((s, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs leading-relaxed text-forest-900/85 sm:text-sm"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-700" />
                            <span>{t(s)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {selectedTherapy.helpsWith.length > 0 && (
                    <div>
                      <p className="text-xs font-bold tracking-wider text-gold-600 uppercase">
                        {lang === 'en' ? 'Helps With' : 'சிறந்த நிவாரணம்'}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {selectedTherapy.helpsWith.map((tag, i) => (
                          <span
                            key={i}
                            className="rounded-full bg-forest-900 px-3.5 py-1 text-xs font-semibold text-gold-400"
                          >
                            {t(tag)}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {relatedConditions.length > 0 && (
                    <div>
                      <p className="text-xs font-bold tracking-wider text-gold-600 uppercase">
                        {lang === 'en'
                          ? `Related Conditions Treated (${relatedConditions.length})`
                          : `தொடர்புடைய வலிகள் (${relatedConditions.length})`}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {relatedConditions.map((cond) => (
                          <Link
                            key={cond.id}
                            to={`/conditions?q=${encodeURIComponent(cond.name.en)}`}
                            onClick={() => setSelectedTherapy(null)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-forest-900/10 bg-white px-3 py-1.5 text-xs font-medium text-forest-900 shadow-2xs transition-colors hover:border-gold-500 hover:bg-gold-100/40"
                          >
                            <span className="font-bold text-gold-600">#{cond.order}</span>
                            <span>{t(cond.name)}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
