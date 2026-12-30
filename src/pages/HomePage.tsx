import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Leaf,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import heroBannerImg from '../assets/hero-banner-clean.jpg';
import {
  GlideArrow,
  HairlineRule,
  MaskedHeading,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { WHY_CHOOSE_US } from '../data/clinicData';
import { PAIN_CONDITIONS } from '../data/conditionsData';
import { DURATION, EASE_CALM, EASE_SNAPPY } from '../motion/tokens';

export default function HomePage() {
  const { lang, t } = useLanguage();
  const { therapies, clinicInfo } = useSiteData();

  return (
    <div>
      {/* Full-Bleed Editorial Hero Section (Seamless Feathered Canvas) */}
      <section className="relative flex min-h-[460px] items-center overflow-hidden bg-[radial-gradient(ellipse_at_85%_45%,#283626_0%,#0f2918_45%,#062815_100%)] text-cream-50 sm:min-h-[540px] lg:min-h-[620px]">
        <motion.img
          initial={{ scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.85, ease: EASE_CALM }}
          src={heroBannerImg}
          alt={
            lang === 'en'
              ? 'Natural chiropractic and holistic wellness session at Smile Wellness Center'
              : 'Smile Wellness Center இயற்கை கைரோபிராக்டிக் மற்றும் ஆரோக்கிய சிகிச்சை'
          }
          className="hero-fade-mask absolute inset-y-0 right-0 h-full w-full object-cover object-center lg:w-[66%] xl:w-[62%]"
        />

        {/* Mobile readability veil; desktop uses seamless CSS feather mask above */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-forest-950/90 via-forest-950/70 to-forest-950/45 lg:hidden" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/40 via-transparent to-forest-950/20" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 md:py-24 lg:px-8">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.04, ease: EASE_CALM }}
              className="inline-flex items-center gap-2 rounded-full border border-gold-400/45 bg-forest-950/60 px-3 py-1 text-[11px] font-semibold tracking-wide text-gold-400 backdrop-blur-xs sm:px-3.5 sm:text-xs"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              {lang === 'en'
                ? 'First Time in Sivakasi • Chiropractic & Holistic Healing'
                : 'சிவகாசியில் முதல்முறையாக • கைரோபிராக்டிக் & இயற்கை சிகிச்சை'}
            </motion.span>

            <h1 className="mt-5 font-display text-3xl font-bold leading-[1.15] text-white sm:text-5xl lg:text-6xl">
              <MaskedHeading immediate delay={0.1}>
                {t(clinicInfo.tagline)}
              </MaskedHeading>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.2, ease: EASE_CALM }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-cream-100/90 sm:mt-5 sm:text-lg"
            >
              {lang === 'en'
                ? 'Drug-free, natural recovery for spine alignment, nerve pain, migraines, joint stiffness, and holistic body balance—blending modern Chiropractic & Scalp Acupuncture with traditional Raja Varma & Reflexology.'
                : 'மருந்துகள் இன்றி முதுகுத்தண்டு சீரமைப்பு, நரம்பு வலி, ஒற்றைத்தலைவலி, மூட்டு வலி மற்றும் முழு உடல் நலனுக்கு நவீன கைரோபிராக்டிக், ஸ்கால்ப் அக்குபஞ்சர், ராஜ வர்மம் & பாத அழுத்த சிகிச்சைகள்.'}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.26, ease: EASE_CALM }}
              className="mt-7 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <motion.div
                whileTap={{ scale: 0.98 }}
                transition={{ duration: DURATION.micro, ease: EASE_SNAPPY }}
              >
                <Link
                  to="/therapies"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-6 py-3 text-sm font-bold text-forest-950 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl sm:w-auto"
                >
                  <span>{lang === 'en' ? 'Explore 7 Therapies' : 'சிகிச்சைகளைப் பார்க்க'}</span>
                  <GlideArrow className="h-4 w-4">
                    <ArrowRight className="h-4 w-4" />
                  </GlideArrow>
                </Link>
              </motion.div>

              <motion.div
                whileTap={{ scale: 0.98 }}
                transition={{ duration: DURATION.micro, ease: EASE_SNAPPY }}
              >
                <Link
                  to="/conditions"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-cream-100/35 bg-forest-950/45 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/15 sm:w-auto"
                >
                  <span>{lang === 'en' ? '30 Pain Solutions' : '30 வலிகளுக்குத் தீர்வு'}</span>
                  <GlideArrow className="h-4 w-4">
                    <ArrowRight className="h-4 w-4" />
                  </GlideArrow>
                </Link>
              </motion.div>

              <a
                href={clinicInfo.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-3 py-2 text-sm font-semibold text-gold-400 transition-colors duration-200 hover:text-gold-100 sm:justify-start"
              >
                <Phone className="h-4 w-4" />
                <span>{clinicInfo.phoneDisplay}</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.34, ease: EASE_CALM }}
              className="mt-9 flex flex-wrap items-center gap-6 border-t border-white/15 pt-6 text-xs text-cream-100/85 sm:text-sm"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-gold-400" />
                <span>{lang === 'en' ? '100% Natural & Safe' : '100% இயற்கை & பாதுகாப்பானது'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-gold-400" />
                <span>{lang === 'en' ? '30+ Pain Conditions Treated' : '30 வகையான வலிகளுக்கு சிகிச்சை'}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gold-400" />
                <span>{lang === 'en' ? 'Solai Colony, Sivakasi' : 'சோலை காலனி, சிவகாசி'}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Therapies Overview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold tracking-widest text-gold-600 uppercase">
              {lang === 'en' ? 'Natural Modalities' : 'சிறப்பு சிகிச்சை முறைகள்'}
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold text-forest-950">
              <MaskedHeading>
                {lang === 'en' ? 'Our 7 Holistic Therapies' : 'எங்களின் 7 இயற்கை சிகிச்சைகள்'}
              </MaskedHeading>
            </h2>
          </div>
          <Link
            to="/therapies"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 transition-colors hover:text-gold-600"
          >
            <span>{lang === 'en' ? 'View full therapy details' : 'முழு விவரம் பார்க்க'}</span>
            <GlideArrow className="h-4 w-4">
              <ArrowRight className="h-4 w-4" />
            </GlideArrow>
          </Link>
        </div>

        <StaggerGroup className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {therapies.map((therapy) => (
            <StaggerItem key={therapy.id}>
              <motion.div
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.992 }}
                transition={{ duration: 0.22, ease: EASE_SNAPPY }}
                className="h-full"
              >
                <Link
                  to={`/therapies#${therapy.id}`}
                  className={`group flex h-full flex-col overflow-hidden rounded-2xl border transition-shadow duration-200 hover:shadow-lg ${
                    therapy.highlight
                      ? 'border-gold-500/60 bg-gradient-to-br from-forest-900 to-forest-950 text-white'
                      : 'border-forest-900/10 bg-white text-forest-950 hover:border-gold-500/40'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-900/10">
                    <img
                      src={therapy.image}
                      alt={t(therapy.name)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    {therapy.badge && (
                      <span
                        className={`absolute top-3 left-3 rounded-full px-3 py-0.5 text-[11px] font-semibold shadow-sm ${
                          therapy.highlight
                            ? 'bg-gold-400 text-forest-950'
                            : 'bg-forest-950/85 text-gold-400 backdrop-blur-xs'
                        }`}
                      >
                        {t(therapy.badge)}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="font-display text-xl font-bold">
                        {t(therapy.name)}
                      </h3>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          therapy.highlight ? 'text-cream-100/85' : 'text-forest-900/75'
                        }`}
                      >
                        {t(therapy.shortDesc)}
                      </p>
                    </div>
                    <div
                      className={`mt-5 inline-flex items-center gap-1.5 text-xs font-semibold ${
                        therapy.highlight
                          ? 'text-gold-400'
                          : 'text-forest-700 group-hover:text-gold-600'
                      }`}
                    >
                      <span>{lang === 'en' ? 'Learn more' : 'மேலும் அறிய'}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* 30 Pain Conditions Preview */}
      <section className="border-y border-gold-500/20 bg-cream-100/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold tracking-widest text-gold-600 uppercase">
              {lang === 'en' ? 'Targeted Relief' : 'துல்லியமான நிவாரணம்'}
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold text-forest-950">
              {lang === 'en'
                ? '30 Types of Pain Effectively Treated'
                : 'உடலில் ஏற்படும் 30 வகையான வலிகளுக்கு திறம்பட சிகிச்சை'}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-forest-900/75">
              {lang === 'en'
                ? 'From sciatic nerve pain and lumbar stiffness to migraine, menstrual pain, and stress-induced aches — explore our interactive condition guide.'
                : 'சயாட்டிக் நரம்பு வலி, முதுகு வலி, ஒற்றைத்தலைவலி, மாதவிடாய் வலி முதல் மன அழுத்த வலி வரை அனைத்திற்கும் சிறந்த இயற்கை தீர்வு.'}
            </p>
          </div>

          <div className="mt-8 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {PAIN_CONDITIONS.slice(0, 15).map((item) => (
              <Link
                key={item.id}
                to={`/conditions?q=${encodeURIComponent(item.name.en)}`}
                className="flex items-center gap-2.5 rounded-xl border border-forest-900/10 bg-white px-3.5 py-2.5 text-sm font-medium text-forest-900 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-500 hover:bg-gold-100/40 active:scale-[0.99]"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest-900 text-xs font-bold text-gold-400">
                  {item.id}
                </span>
                <span className="truncate">{t(item.name)}</span>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <motion.div
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: DURATION.micro, ease: EASE_SNAPPY }}
              className="inline-block"
            >
              <Link
                to="/conditions"
                className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-6 py-3 text-sm font-semibold text-cream-50 shadow-sm transition-colors duration-200 hover:bg-forest-800"
              >
                <span>
                  {lang === 'en'
                    ? 'Search All 30 Pain Solutions'
                    : 'அனைத்து 30 வலிகளையும் பார்க்க'}
                </span>
                <ArrowRight className="h-4 w-4 text-gold-400" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Smile Wellness Center */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <HairlineRule className="mb-12 bg-gold-500/30" />
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-gold-600 uppercase">
              <Leaf className="h-4 w-4" />
              {lang === 'en' ? 'Why Smile Wellness Center?' : 'ஏன் Smile Wellness Center?'}
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-forest-950">
              {t(clinicInfo.secondaryTagline)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-forest-900/75">
              {lang === 'en'
                ? 'We combine the time-tested healing traditions of Tamil Varma and Acupuncture with modern Chiropractic alignment and Reflexology — tailored safely for elders, working adults, diabetic patients, and families.'
                : 'பாரம்பரிய வர்மம், அக்குபஞ்சர் ஆகியவற்றுடன் நவீன கைரோபிராக்டிக் மற்றும் பாத அழுத்த சிகிச்சையை இணைத்து, அனைத்து வயதினருக்கும் பாதுகாப்பான சிகிச்சை வழங்குகிறோம்.'}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 rounded-full border border-forest-900/20 bg-white px-5 py-2.5 text-sm font-semibold text-forest-900 transition-colors duration-200 hover:border-gold-500 hover:bg-gold-100/30"
              >
                <HeartHandshake className="h-4 w-4 text-forest-700" />
                <span>{lang === 'en' ? 'View Care Programs' : 'நலத் திட்டங்களைப் பார்க்க'}</span>
              </Link>
            </div>
          </div>

          <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_US.map((pillar, idx) => (
              <StaggerItem key={idx}>
                <div className="h-full rounded-2xl border border-forest-900/10 bg-white p-5 shadow-2xs transition-colors duration-200 hover:border-gold-500/40">
                  <CheckCircle2 className="h-6 w-6 text-forest-700" />
                  <h3 className="mt-3 font-display text-lg font-bold text-forest-950">
                    {t(pillar.title)}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-forest-900/75">
                    {t(pillar.description)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
        <div className="flex flex-col items-stretch justify-between gap-6 rounded-3xl bg-gradient-to-r from-forest-900 via-forest-800 to-forest-950 p-6 text-white shadow-xl sm:p-8 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="font-display text-xl font-bold sm:text-3xl">
              {lang === 'en'
                ? 'Ready for a Pain-Free, Balanced Life?'
                : 'வலியில்லா ஆரோக்கியமான வாழ்விற்கு இன்றே பதிவு செய்யுங்கள்!'}
            </h2>
            <p className="mt-2 text-xs text-cream-100/85 sm:text-sm">
              {t(clinicInfo.address)} • {clinicInfo.phoneDisplay}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <motion.div
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: DURATION.micro, ease: EASE_SNAPPY }}
            >
              <Link
                to="/therapies"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-bold text-forest-950 transition-colors duration-200 hover:bg-gold-500 sm:w-auto"
              >
                <span>{lang === 'en' ? 'Explore Our Therapies' : 'சிகிச்சைகளைப் பார்க்க'}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10 sm:w-auto"
            >
              <span>{lang === 'en' ? 'Contact Clinic' : 'தொடர்பு கொள்ள'}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
