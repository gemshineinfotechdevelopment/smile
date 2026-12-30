import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Heart, Leaf, MapPin, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import sanctuaryImg from '../assets/hero-wellness.jpg';
import {
  HairlineRule,
  ImageCurtain,
  MaskedHeading,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { WHY_CHOOSE_US } from '../data/clinicData';
import { DURATION, EASE_CALM, EASE_SNAPPY } from '../motion/tokens';

export default function AboutPage() {
  const { lang, t } = useLanguage();
  const { clinicInfo } = useSiteData();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {/* Intro Hero */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_CALM }}
        className="grid items-center gap-8 rounded-3xl border border-forest-900/10 bg-white p-5 shadow-sm sm:gap-10 sm:p-8 lg:grid-cols-12 lg:p-12"
      >
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-gold-600 uppercase">
            <Leaf className="h-4 w-4" />
            {lang === 'en' ? 'About Smile Wellness Center' : 'Smile Wellness Center பற்றி'}
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-forest-950 sm:text-4xl">
            <MaskedHeading immediate delay={0.08}>
              {t(clinicInfo.motto)}
            </MaskedHeading>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-forest-900/80">
            {lang === 'en'
              ? 'Located in Solai Colony, Sivakasi, Smile Wellness Center is dedicated to helping individuals and families overcome chronic pain, nerve compression, stress, and mobility limitations without relying on heavy medications or invasive procedures.'
              : 'சிவகாசி சோலை காலனியில் அமைந்துள்ள Smile Wellness Center, மருந்துகள் மற்றும் அறுவை சிகிச்சைகள் இன்றி நாள்பட்ட வலிகள், நரம்பு அழுத்தம், மன அழுத்தம் மற்றும் உடல் இயக்கச் சிரமங்களிலிருந்து விடுபட உதவும் இயற்கை நல மையமாகும்.'}
          </p>
          <p className="mt-3 text-base leading-relaxed text-forest-900/80">
            {lang === 'en'
              ? 'We are proud to bring Sivakasi’s first specialized Chiropractic Therapy alongside ancient royal Tamil Raja Varma, Acupuncture, Scalp Acupuncture, Foot Reflexology, Cupping, and Sujok Six Ki under one caring roof.'
              : 'சிவகாசியில் முதல்முறையாக கைரோபிராக்டிக் தெரபியுடன், பாரம்பரிய ராஜ வர்ம சிகிச்சை, அக்குபஞ்சர், ஸ்கால்ப் அக்குபஞ்சர், பாத அழுத்த சிகிச்சை, கப்பிங் மற்றும் சுஜோக் சிக்ஸ் கி ஆகியவற்றை ஒரே இடத்தில் வழங்குகிறோம்.'}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <motion.div
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: DURATION.micro, ease: EASE_SNAPPY }}
            >
              <Link
                to="/therapies"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-900 px-6 py-3 text-sm font-semibold text-gold-400 transition-colors hover:bg-forest-800 sm:w-auto"
              >
                <span>{lang === 'en' ? 'Explore Our Therapies' : 'சிகிச்சை முறைகள்'}</span>
              </Link>
            </motion.div>
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-forest-900/20 px-6 py-3 text-sm font-semibold text-forest-900 transition-colors hover:bg-forest-50 sm:w-auto"
            >
              <span>{lang === 'en' ? 'Contact Us' : 'தொடர்பு கொள்ள'}</span>
            </Link>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl shadow-lg lg:col-span-5">
          <ImageCurtain className="h-full w-full">
            <img
              src={sanctuaryImg}
              alt={
                lang === 'en'
                  ? 'Calm natural therapy room at Smile Wellness Center'
                  : 'Smile Wellness Center அமைதியான சிகிச்சை அறை'
              }
              className="aspect-square w-full object-cover"
            />
          </ImageCurtain>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-950/90 via-forest-950/45 to-transparent p-5 pt-14 text-white">
            <p className="font-display text-lg font-bold text-gold-400">
              {lang === 'en'
                ? 'Your Health Is Our Primary Goal'
                : 'உங்கள் ஆரோக்கியமே எங்கள் முதன்மை குறிக்கோள்'}
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-cream-100/85">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-400" />
              <span>{t(clinicInfo.address)}</span>
            </p>
          </div>
        </div>
      </motion.div>

      {/* Values */}
      <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-3">
        {[
          {
            icon: ShieldCheck,
            title: { en: 'Safe & Natural Care', ta: 'பாதுகாப்பான இயற்கை சிகிச்சை' },
            desc: {
              en: 'Suitable across age groups — from working adults to senior citizens and diabetic patients.',
              ta: 'பணியாளர்கள் முதல் மூத்தவர்கள் மற்றும் நீரிழிவு நோயாளிகள் வரை அனைவருக்கும் பாதுகாப்பானது.',
            },
          },
          {
            icon: Award,
            title: { en: 'Ancient + Modern Synergy', ta: 'பாரம்பரியமும் நவீனமும்' },
            desc: {
              en: 'Royal Raja Varma & Reflexology paired with modern spinal alignment and Scalp Acupuncture.',
              ta: 'மன்னர்கள் பயன்படுத்திய வர்ம மருத்துவமும் நவீன முதுகுத்தண்டு சீரமைப்பும் இணைந்த சிகிச்சை.',
            },
          },
          {
            icon: Heart,
            title: { en: 'Root-Cause Relief', ta: 'மூல காரணத்திற்குத் தீர்வு' },
            desc: {
              en: 'We focus on nervous system balance, circulation, posture, and quality sleep — not temporary masking.',
              ta: 'தற்காலிக நிவாரணமல்லாது நரம்பு சமநிலை, இரத்த ஓட்டம் மற்றும் நல்ல தூக்கத்தை உறுதி செய்கிறோம்.',
            },
          },
        ].map((card, i) => (
          <StaggerItem key={i}>
            <div className="h-full rounded-2xl border border-forest-900/10 bg-white p-6 shadow-2xs transition-colors duration-200 hover:border-gold-500/40">
              <card.icon className="h-7 w-7 text-gold-600" />
              <h2 className="mt-3 font-display text-xl font-bold text-forest-950">
                {t(card.title)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-forest-900/75">{t(card.desc)}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>

      {/* Why Smile Checklist */}
      <section className="mt-12 rounded-3xl bg-cream-100/80 p-8 sm:p-10">
        <HairlineRule className="mb-6 bg-gold-500/30" />
        <h2 className="font-display text-2xl font-bold text-forest-950 sm:text-3xl">
          {lang === 'en' ? 'Why Patients Trust Smile Wellness Center' : 'ஏன் Smile Wellness Center?'}
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 rounded-2xl bg-white p-5 shadow-2xs transition-colors duration-200 hover:border-gold-500/40"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest-700" />
              <div>
                <h3 className="font-display text-lg font-bold text-forest-950">{t(item.title)}</h3>
                <p className="mt-1 text-sm text-forest-900/75">{t(item.description)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
