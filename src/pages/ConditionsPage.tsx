import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Search,
  Stethoscope,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MaskedHeading } from '../components/MotionPrimitives';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData, type ManagedTherapy } from '../context/SiteDataContext';
import {
  CONDITION_CATEGORIES,
  PAIN_CONDITIONS,
  type ConditionCategory,
  type PainCondition,
} from '../data/conditionsData';
import { DURATION, EASE_CALM, EASE_SNAPPY } from '../motion/tokens';

export default function ConditionsPage() {
  const { lang, t } = useLanguage();
  const { therapies } = useSiteData();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [activeCategory, setActiveCategory] = useState<ConditionCategory | 'all'>('all');
  const [selectedCondition, setSelectedCondition] = useState<PainCondition | null>(null);

  const therapyMap = useMemo(() => {
    const map = new Map<string, ManagedTherapy>();
    therapies.forEach((item) => map.set(item.id, item));
    return map;
  }, [therapies]);

  const filteredConditions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PAIN_CONDITIONS.filter((c) => {
      const matchesCat = activeCategory === 'all' || c.category === activeCategory;
      const matchesText =
        !q ||
        c.name.en.toLowerCase().includes(q) ||
        c.name.ta.toLowerCase().includes(q) ||
        String(c.id) === q;
      return matchesCat && matchesText;
    });
  }, [activeCategory, query]);

  // Close modal with Escape and lock background scroll while open
  useEffect(() => {
    if (!selectedCondition) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCondition(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCondition]);

  const selectedTherapies = useMemo(() => {
    if (!selectedCondition) return [];
    return selectedCondition.recommendedTherapies
      .map((tid) => therapyMap.get(tid))
      .filter((item): item is ManagedTherapy => Boolean(item));
  }, [selectedCondition, therapyMap]);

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
          <Stethoscope className="h-4 w-4" />
          {lang === 'en' ? 'Interactive Pain Finder' : 'வலி நிவாரண வழிகாட்டி'}
        </span>
        <h1 className="mt-2 font-display text-2xl font-bold text-forest-950 sm:text-4xl">
          <MaskedHeading immediate delay={0.08}>
            {lang === 'en'
              ? '30 Pain & Health Conditions Treated'
              : 'சிகிச்சை அளிக்கப்படும் 30 வகையான வலிகள்'}
          </MaskedHeading>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-forest-900/75 sm:text-base">
          {lang === 'en'
            ? 'Search, filter, or tap any condition to view the recommended natural therapies and key benefits.'
            : 'எந்தவொரு வலியையும் கிளிக் செய்து, அதற்குப் பொருத்தமான இயற்கை சிகிச்சை மற்றும் நன்மைகளை விரிவாகப் பாருங்கள்.'}
        </p>
      </motion.div>

      {/* Search & Category Controls */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-forest-900/45" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'Search pain (e.g. Sciatica, Knee, Migraine)...'
                : 'வலியைத் தேடுங்கள் (எ.கா. முதுகு, தலைவலி)...'
            }
            className="w-full rounded-xl border border-forest-900/15 bg-white py-2.5 pr-9 pl-10 text-sm text-forest-950 transition-colors duration-200 placeholder:text-forest-900/45 focus:border-gold-500 focus:outline-none"
          />
          <AnimatePresence>
            {query && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: DURATION.micro }}
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-forest-900/50 hover:bg-forest-100 hover:text-forest-900"
              >
                <X className="h-3.5 w-3.5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Category Filter Tabs (horizontal swipe strip on mobile) */}
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0">
          {CONDITION_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'text-gold-400'
                    : 'border border-forest-900/15 bg-white text-forest-900 hover:bg-forest-50'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="condition-cat-pill"
                    transition={{ duration: 0.28, ease: EASE_SNAPPY }}
                    className="absolute inset-0 -z-10 rounded-full bg-forest-900 shadow-xs"
                  />
                )}
                <span className="relative z-10">{t(cat.label)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtle animated result counter */}
      <div className="mt-5 flex items-center justify-between text-xs text-forest-900/65">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={`${filteredConditions.length}-${lang}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: EASE_SNAPPY }}
            className="font-medium"
          >
            {lang === 'en'
              ? `Showing ${filteredConditions.length} of ${PAIN_CONDITIONS.length} conditions — tap a card to view details`
              : `${PAIN_CONDITIONS.length}-ல் ${filteredConditions.length} வலிகள் — விவரங்களுக்கு கார்டை கிளிக் செய்யவும்`}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Conditions Grid */}
      <AnimatePresence mode="wait">
        {filteredConditions.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE_CALM }}
            className="mt-12 rounded-2xl border border-forest-900/10 bg-white p-10 text-center"
          >
            <p className="text-sm text-forest-900/70">
              {lang === 'en'
                ? 'No matching condition found. Try clearing your search or contact us directly.'
                : 'பொருத்தமான வலி எதுவும் கிடைக்கவில்லை. தேடலை மாற்றிப் பார்க்கவும்.'}
            </p>
          </motion.div>
        ) : (
          <motion.div
            key={`${activeCategory}-${filteredConditions.length}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_CALM }}
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredConditions.map((condition) => (
              <div
                key={condition.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedCondition(condition)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCondition(condition);
                  }
                }}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-forest-900/10 bg-white p-5 text-left shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-500/60 hover:shadow-md focus-visible:outline-2 focus-visible:outline-gold-500 active:scale-[0.99]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest-900 text-xs font-bold text-gold-400">
                      {condition.id}
                    </span>
                    <span className="rounded-full bg-cream-100 px-2.5 py-0.5 text-[11px] font-medium text-forest-800">
                      {t(
                        CONDITION_CATEGORIES.find((c) => c.id === condition.category)!.label
                      )}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-lg font-bold text-forest-950">
                    {t(condition.name)}
                  </h2>

                  <p className="mt-2 text-xs font-semibold tracking-wide text-forest-900/55 uppercase">
                    {lang === 'en' ? 'Recommended Therapies' : 'பரிந்துரைக்கப்படும் சிகிச்சைகள்'}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {condition.recommendedTherapies.map((tid) => {
                      const therapy = therapyMap.get(tid);
                      if (!therapy) return null;
                      return (
                        <Link
                          key={tid}
                          to={`/therapies#${tid}`}
                          onClick={(e) => e.stopPropagation()}
                          className="rounded-lg bg-forest-50 px-2.5 py-1 text-xs font-medium text-forest-800 transition-colors hover:bg-forest-100"
                        >
                          {t(therapy.name)}
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCondition(condition);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-forest-900 px-4 py-2 text-xs font-bold text-gold-400 shadow-2xs transition-colors hover:bg-forest-800"
                  >
                    <span>
                      {lang === 'en' ? 'View Details' : 'விவரம் பார்க்க'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Condition Detail Modal (portaled to body so PageTransition transforms never clip it) */}
      {createPortal(
        <AnimatePresence>
          {selectedCondition && (
            <motion.div
              key="condition-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_CALM }}
              onClick={() => setSelectedCondition(null)}
              className="fixed inset-0 z-50 flex items-end justify-center bg-forest-950/70 p-0 backdrop-blur-xs sm:items-center sm:p-4"
              role="dialog"
              aria-modal="true"
              aria-labelledby="condition-modal-title"
            >
            <motion.div
              key={selectedCondition.id}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EASE_CALM }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-cream-50 shadow-2xl sm:rounded-3xl"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-gold-500/25 bg-forest-950 px-5 py-5 text-white sm:px-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gold-400 text-xs font-bold text-forest-950">
                      {selectedCondition.id}
                    </span>
                    <span className="rounded-full border border-gold-400/40 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-gold-400">
                      {t(
                        CONDITION_CATEGORIES.find(
                          (c) => c.id === selectedCondition.category
                        )!.label
                      )}
                    </span>
                  </div>
                  <h2
                    id="condition-modal-title"
                    className="mt-2 font-display text-xl font-bold text-white sm:text-2xl"
                  >
                    {t(selectedCondition.name)}
                  </h2>
                  <p className="mt-0.5 text-xs text-cream-100/75">
                    {lang === 'en'
                      ? selectedCondition.name.ta
                      : selectedCondition.name.en}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCondition(null)}
                  aria-label="Close details"
                  className="shrink-0 cursor-pointer rounded-full bg-white/10 p-2 text-cream-100 transition-colors hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="no-scrollbar flex-1 space-y-4 overflow-y-auto p-5 sm:p-7">
                <p className="text-xs font-bold tracking-wider text-gold-600 uppercase">
                  {lang === 'en'
                    ? `Recommended Natural Therapies (${selectedTherapies.length})`
                    : `பரிந்துரைக்கப்படும் இயற்கை சிகிச்சைகள் (${selectedTherapies.length})`}
                </p>

                {selectedTherapies.map((therapy) => (
                  <div
                    key={therapy.id}
                    className="overflow-hidden rounded-2xl border border-forest-900/10 bg-white shadow-2xs"
                  >
                    <div className="grid sm:grid-cols-12">
                      <div className="aspect-[16/9] overflow-hidden bg-forest-900/10 sm:col-span-4 sm:aspect-auto">
                        <img
                          src={therapy.image}
                          alt={t(therapy.name)}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col justify-between p-4 sm:col-span-8 sm:p-5">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-base font-bold text-forest-950 sm:text-lg">
                              {t(therapy.name)}
                            </h3>
                            {therapy.badge && (
                              <span className="rounded-full bg-gold-100 px-2.5 py-0.5 text-[10px] font-semibold text-gold-600">
                                {t(therapy.badge)}
                              </span>
                            )}
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-forest-900/75 sm:text-sm">
                            {t(therapy.shortDesc)}
                          </p>

                          {therapy.benefits.length > 0 && (
                            <ul className="mt-3 space-y-1.5">
                              {therapy.benefits.slice(0, 3).map((b, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2 text-xs text-forest-900/85"
                                >
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest-700" />
                                  <span>{t(b)}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        <div className="mt-4">
                          <Link
                            to={`/therapies#${therapy.id}`}
                            onClick={() => setSelectedCondition(null)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-forest-800 transition-colors hover:text-gold-600"
                          >
                            <span>
                              {lang === 'en'
                                ? 'View Full Therapy Details'
                                : 'முழு சிகிச்சை விவரம்'}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Modal Footer removed per request */}
            </motion.div>
          </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
}
