import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Layers,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  HairlineRule,
  MaskedHeading,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { WELLNESS_PROGRAMS, type WellnessProgram } from '../data/programsData';
import { EASE_CALM } from '../motion/tokens';

export default function ProgramsPage() {
  const { lang, t } = useLanguage();
  const { therapies } = useSiteData();
  const [selectedProgram, setSelectedProgram] = useState<WellnessProgram | null>(null);

  const getTherapy = (id: string) => therapies.find((item) => item.id === id);

  useEffect(() => {
    if (!selectedProgram) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProgram(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProgram]);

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
          <Layers className="h-4 w-4" />
          {lang === 'en' ? 'Goal-Based Care Plans' : 'ஒருங்கிணைந்த நலத் திட்டங்கள்'}
        </span>
        <h1 className="mt-2 font-display text-2xl font-bold text-forest-950 sm:text-4xl">
          <MaskedHeading immediate delay={0.08}>
            {lang === 'en' ? 'Holistic Wellness Programs' : 'முழுமையான நலத் திட்டங்கள்'}
          </MaskedHeading>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-forest-900/75 sm:text-base">
          {lang === 'en'
            ? 'Our practitioners combine complementary therapies based on your exact pain pattern, age, and recovery goals.'
            : 'உங்கள் வலி, வயது மற்றும் உடல் தேவைகளுக்கு ஏற்ப பல இயற்கை சிகிச்சைகளை இணைத்து வழங்குகிறோம்.'}
        </p>
      </motion.div>

      {/* Programs Grid */}
      <StaggerGroup className="mt-10 grid gap-6 lg:grid-cols-2">
        {WELLNESS_PROGRAMS.map((program) => {
          const leadTherapy = getTherapy(program.includedTherapies[0]);
          return (
            <StaggerItem key={program.id}>
              <div
                role="button"
                tabIndex={0}
                onClick={() => setSelectedProgram(program)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProgram(program);
                  }
                }}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-forest-900/10 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-500/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-gold-500"
              >
                {leadTherapy && (
                  <div className="relative aspect-[16/8] w-full overflow-hidden bg-forest-900/10">
                    <img
                      src={leadTherapy.image}
                      alt={t(program.title)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-8">
                  <div>
                    <span className="text-xs font-semibold text-gold-600 uppercase">
                      {t(program.subtitle)}
                    </span>

                    <h2 className="mt-1.5 font-display text-xl font-bold text-forest-950 sm:text-2xl">
                      {t(program.title)}
                    </h2>

                    <ul className="mt-4 space-y-2">
                      {program.focusAreas.map((area, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-forest-900/85"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                          <span>{t(area)}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5">
                      <p className="text-xs font-semibold tracking-wide text-forest-900/55 uppercase">
                        {lang === 'en' ? 'Included Therapies' : 'இணைக்கப்படும் சிகிச்சைகள்'}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {program.includedTherapies.map((tid) => {
                          const found = getTherapy(tid);
                          return (
                            <Link
                              key={tid}
                              to={`/therapies#${tid}`}
                              onClick={(e) => e.stopPropagation()}
                              className="rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-800 transition-colors hover:bg-forest-100"
                            >
                              {found ? t(found.name) : tid}
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    <p className="mt-4 rounded-xl bg-cream-50 p-3.5 text-xs leading-relaxed text-forest-900/80">
                      <strong className="text-forest-950">
                        {lang === 'en' ? 'Ideal for: ' : 'யாருக்கு சிறந்தது: '}
                      </strong>
                      {t(program.recommendedFor)}
                    </p>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProgram(program);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-forest-900 px-5 py-2.5 text-xs font-bold text-gold-400 transition-colors hover:bg-forest-800"
                    >
                      <span>{lang === 'en' ? 'View Details' : 'விவரம் பார்க்க'}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerGroup>

      {/* First Visit Journey */}
      <section className="mt-14 rounded-3xl border border-gold-500/25 bg-forest-950 p-6 text-white sm:p-10">
        <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-gold-400 uppercase">
          <ClipboardList className="h-4 w-4" />
          {lang === 'en' ? 'Your First Visit' : 'முதல் வருகை செயல்முறை'}
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
          {lang === 'en'
            ? 'How Your Recovery Journey Works'
            : 'உங்கள் சிகிச்சைப் பயணம் எவ்வாறு அமையும்'}
        </h2>

        <HairlineRule
          delay={0.12}
          className="mt-8 hidden bg-gradient-to-r from-gold-400 via-gold-500/70 to-gold-400/25 md:block"
        />

        <StaggerGroup className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            {
              step: '01',
              title: { en: 'Consultation & Assessment', ta: 'ஆலோசனை & உடல் பரிசோதனை' },
              desc: {
                en: 'We listen to your pain history, check posture/nerve tension, and understand your daily routine.',
                ta: 'உங்கள் வலி வரலாறு, உடல் அமைப்பு மற்றும் நரம்பு நிலையைக் கவனமாகப் பரிசோதிக்கிறோம்.',
              },
            },
            {
              step: '02',
              title: { en: 'Personalized Natural Therapy', ta: 'தனிப்பட்ட இயற்கை சிகிச்சை' },
              desc: {
                en: 'We apply the right combination of Chiropractic, Acupuncture, Raja Varma, Reflexology, or Cupping.',
                ta: 'உங்களுக்குப் பொருத்தமான கைரோபிராக்டிக், அக்குபஞ்சர், ராஜ வர்மம் அல்லது பாத அழுத்த சிகிச்சை வழங்கப்படுகிறது.',
              },
            },
            {
              step: '03',
              title: { en: 'Recovery & Maintenance', ta: 'தொடர் கண்காணிப்பு & ஆலோசனை' },
              desc: {
                en: 'Follow-up guidance on posture, rest, and preventive wellness so pain stays away long-term.',
                ta: 'வலி மீண்டும் வராமல் இருக்க சரியான உடல் நிலை மற்றும் ஆரோக்கிய வழிகாட்டுதல்கள் வழங்கப்படும்.',
              },
            },
          ].map((item) => (
            <StaggerItem key={item.step}>
              <div className="h-full rounded-2xl border border-white/15 bg-white/5 p-6 transition-colors duration-200 hover:border-gold-400/40">
                <span className="font-display text-2xl font-bold text-gold-400">
                  {item.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold">{t(item.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-100/80">
                  {t(item.desc)}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Program Detail Modal (portaled to body so PageTransition transforms never clip it) */}
      {createPortal(
        <AnimatePresence>
          {selectedProgram && (
            <motion.div
              key="program-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_CALM }}
              onClick={() => setSelectedProgram(null)}
              className="fixed inset-0 z-50 flex items-end justify-center bg-forest-950/70 p-0 backdrop-blur-xs sm:items-center sm:p-4"
              role="dialog"
              aria-modal="true"
              aria-labelledby="program-modal-title"
            >
              <motion.div
                key={selectedProgram.id}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.98 }}
                transition={{ duration: 0.25, ease: EASE_CALM }}
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-cream-50 shadow-2xl sm:rounded-3xl"
              >
                <div className="flex items-start justify-between gap-4 border-b border-gold-500/25 bg-forest-950 px-5 py-5 text-white sm:px-7">
                  <div>
                    <span className="text-[11px] font-semibold tracking-wider text-gold-400 uppercase">
                      {t(selectedProgram.subtitle)}
                    </span>
                    <h2
                      id="program-modal-title"
                      className="mt-1 font-display text-xl font-bold text-white sm:text-2xl"
                    >
                      {t(selectedProgram.title)}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(null)}
                    aria-label="Close details"
                    className="shrink-0 cursor-pointer rounded-full bg-white/10 p-2 text-cream-100 transition-colors hover:bg-white/20"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="no-scrollbar flex-1 space-y-5 overflow-y-auto p-5 sm:p-7">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-gold-600 uppercase">
                      {lang === 'en' ? 'Focus Areas' : 'முக்கிய இலக்கு பகுதிகள்'}
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {selectedProgram.focusAreas.map((area, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-forest-900/85"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" />
                          <span>{t(area)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-white p-4 text-xs leading-relaxed text-forest-900/85 shadow-2xs">
                    <strong className="text-forest-950">
                      {lang === 'en' ? 'Ideal for: ' : 'யாருக்கு சிறந்தது: '}
                    </strong>
                    {t(selectedProgram.recommendedFor)}
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-bold tracking-wider text-gold-600 uppercase">
                      {lang === 'en'
                        ? `Included Therapies (${selectedProgram.includedTherapies.length})`
                        : `இணைக்கப்படும் சிகிச்சைகள் (${selectedProgram.includedTherapies.length})`}
                    </p>

                    {selectedProgram.includedTherapies.map((tid) => {
                      const therapy = getTherapy(tid);
                      if (!therapy) return null;
                      return (
                        <div
                          key={tid}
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
                            <div className="p-4 sm:col-span-8">
                              <h3 className="font-display text-base font-bold text-forest-950">
                                {t(therapy.name)}
                              </h3>
                              <p className="mt-1 text-xs leading-relaxed text-forest-900/75">
                                {t(therapy.shortDesc)}
                              </p>
                              <Link
                                to={`/therapies#${therapy.id}`}
                                onClick={() => setSelectedProgram(null)}
                                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-forest-800 hover:text-gold-600"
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
                      );
                    })}
                  </div>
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
