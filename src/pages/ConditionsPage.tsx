import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search, Stethoscope, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MaskedHeading } from '../components/MotionPrimitives';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData, type ManagedTherapy } from '../context/SiteDataContext';
import {
  CONDITION_CATEGORIES,
  PAIN_CONDITIONS,
  type ConditionCategory,
} from '../data/conditionsData';
import { DURATION, EASE_CALM, EASE_SNAPPY } from '../motion/tokens';

export default function ConditionsPage() {
  const { lang, t } = useLanguage();
  const { therapies } = useSiteData();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [activeCategory, setActiveCategory] = useState<ConditionCategory | 'all'>('all');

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
          <Stethoscope className="h-4 w-4" />
          {lang === 'en' ? 'Interactive Pain Finder' : 'வலி நிவாரண வழிகாட்டி'}
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-forest-950 sm:text-4xl">
          <MaskedHeading immediate delay={0.08}>
            {lang === 'en'
              ? '30 Pain & Health Conditions Treated'
              : 'சிகிச்சை அளிக்கப்படும் 30 வகையான வலிகள்'}
          </MaskedHeading>
        </h1>
        <p className="mt-3 text-base text-forest-900/75">
          {lang === 'en'
            ? 'Search or filter by body area to see which natural therapies at Smile Wellness Center help your condition, and book directly.'
            : 'உங்கள் வலி அல்லது பிரச்சனையைத் தேடி, அதற்குப் பொருத்தமான இயற்கை சிகிச்சை முறையைப் பார்த்து உடனே முன்பதிவு செய்யுங்கள்.'}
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

        {/* Category Filter Tabs with shared layout indicator */}
        <div className="flex flex-wrap items-center gap-2">
          {CONDITION_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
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
              ? `Showing ${filteredConditions.length} of ${PAIN_CONDITIONS.length} conditions`
              : `${PAIN_CONDITIONS.length}-ல் ${filteredConditions.length} வலிகள் காட்டப்படுகின்றன`}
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
            {filteredConditions.map((condition) => {
              const primaryTherapyId = condition.recommendedTherapies[0];
              return (
                <div
                  key={condition.id}
                  className="group flex flex-col justify-between rounded-2xl border border-forest-900/10 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-500/60 hover:shadow-md"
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
                            className="rounded-lg bg-forest-50 px-2.5 py-1 text-xs font-medium text-forest-800 transition-colors hover:bg-forest-100"
                          >
                            {t(therapy.name)}
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  <Link
                    to={`/book?therapy=${primaryTherapyId}&condition=${encodeURIComponent(
                      condition.name.en
                    )}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-gold-600 transition-colors hover:text-forest-900"
                  >
                    <span>
                      {lang === 'en' ? 'Book Consultation for This' : 'இதற்கு முன்பதிவு செய்ய'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
