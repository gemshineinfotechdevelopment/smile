import { Link } from 'react-router-dom';
import { CalendarCheck, CheckCircle2, ClipboardList, Clock, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import {
  HairlineRule,
  MaskedHeading,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { WELLNESS_PROGRAMS } from '../data/programsData';
import { DURATION, EASE_CALM, EASE_SNAPPY } from '../motion/tokens';

export default function ProgramsPage() {
  const { lang, t } = useLanguage();
  const { therapies } = useSiteData();

  const getTherapy = (id: string) => therapies.find((item) => item.id === id);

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
          <Layers className="h-4 w-4" />
          {lang === 'en' ? 'Goal-Based Care Plans' : 'முழுமையான நலத் திட்டங்கள்'}
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-forest-950 sm:text-4xl">
          <MaskedHeading immediate delay={0.08}>
            {lang === 'en' ? 'Integrated Wellness Programs' : 'ஒருங்கிணைந்த ஆரோக்கிய நலத் திட்டங்கள்'}
          </MaskedHeading>
        </h1>
        <p className="mt-3 text-base text-forest-900/75">
          {lang === 'en'
            ? 'For lasting relief, our practitioners often combine complementary natural therapies into structured care plans tailored to your recovery goals.'
            : 'நிரந்தர நிவாரணத்திற்காக, உங்கள் உடல்நிலை மற்றும் இலக்குகளுக்கு ஏற்ப பல இயற்கை சிகிச்சைகளை ஒருங்கிணைத்து சிறப்பு நலத் திட்டங்களாக வழங்குகிறோம்.'}
        </p>
      </motion.div>

      {/* Programs Grid */}
      <StaggerGroup className="mt-10 grid gap-6 lg:grid-cols-2">
        {WELLNESS_PROGRAMS.map((program) => {
          const leadTherapy = getTherapy(program.includedTherapies[0]);
          return (
            <StaggerItem key={program.id}>
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-forest-900/10 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-500/40 hover:shadow-md">
                {leadTherapy && (
                  <div className="relative aspect-[16/8] w-full overflow-hidden bg-forest-900/10">
                    <img
                      src={leadTherapy.image}
                      alt={t(program.title)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    {program.priorBookingNote && (
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-forest-950/85 px-3 py-1 text-xs font-semibold text-gold-400 backdrop-blur-xs">
                        <Clock className="h-3 w-3" />
                        {t(program.priorBookingNote)}
                      </span>
                    )}
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <span className="text-xs font-semibold text-gold-600 uppercase">
                      {t(program.subtitle)}
                    </span>

                    <h2 className="mt-1.5 font-display text-2xl font-bold text-forest-950">
                      {t(program.title)}
                    </h2>

                    <ul className="mt-4 space-y-2">
                      {program.focusAreas.map((area, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-forest-900/85">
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

                  <div className="mt-6 flex flex-wrap gap-3">
                    <motion.div
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ duration: DURATION.micro, ease: EASE_SNAPPY }}
                    >
                      <Link
                        to={`/book?therapy=${program.includedTherapies[0]}&condition=${encodeURIComponent(
                          program.title.en
                        )}`}
                        className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-5 py-2.5 text-xs font-bold text-gold-400 transition-colors hover:bg-forest-800"
                      >
                        <CalendarCheck className="h-4 w-4" />
                        <span>{lang === 'en' ? 'Book This Program' : 'திட்டத்திற்கு முன்பதிவு'}</span>
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerGroup>

      {/* First Visit Journey */}
      <section className="mt-14 rounded-3xl border border-gold-500/25 bg-forest-950 p-8 text-white sm:p-10">
        <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-gold-400 uppercase">
          <ClipboardList className="h-4 w-4" />
          {lang === 'en' ? 'Your First Visit' : 'முதல் வருகை செயல்முறை'}
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
          {lang === 'en'
            ? 'How Your Recovery Journey Works'
            : 'உங்கள் சிகிச்சைப் பயணம் எவ்வாறு அமையும்'}
        </h2>

        {/* Animated gold progression line connecting steps 01 → 02 → 03 */}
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
                <span className="font-display text-2xl font-bold text-gold-400">{item.step}</span>
                <h3 className="mt-2 font-display text-lg font-bold">{t(item.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-100/80">{t(item.desc)}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </div>
  );
}
