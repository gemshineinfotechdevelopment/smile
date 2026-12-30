import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { EASE_CALM } from '../motion/tokens';

export default function ContactPage() {
  const { lang, t } = useLanguage();
  const { clinicInfo } = useSiteData();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: EASE_CALM }}
        className="max-w-2xl"
      >
        <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-gold-600 uppercase">
          <MapPin className="h-4 w-4" />
          {lang === 'en' ? 'Visit & Contact' : 'தொடர்பு & முகவரி'}
        </span>
        <h1 className="mt-2 font-display text-2xl font-bold text-forest-950 sm:text-4xl">
          {lang === 'en' ? 'Contact Smile Wellness Center' : 'Smile Wellness Center தொடர்பு'}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-forest-900/75 sm:text-base">
          {lang === 'en'
            ? 'Have questions about Chiropractic, Scalp Acupuncture, Raja Varma, or Reflexology? Reach out by phone, WhatsApp, or visit our Sivakasi clinic.'
            : 'சிகிச்சைகள் குறித்த விவரங்களுக்கு எங்கள் சிவகாசி மையத்தைத் தொலைபேசி அல்லது வாட்ஸ்அப் மூலம் தொடர்பு கொள்ளுங்கள்.'}
        </p>
      </motion.div>

      <div className="mt-8 grid gap-6 sm:mt-10 lg:grid-cols-12 lg:gap-8">
        {/* Clinic Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: EASE_CALM }}
          className="flex flex-col justify-between gap-6 rounded-3xl border border-forest-900/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5"
        >
          <div className="space-y-6">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-100/70 text-gold-600">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-forest-950">
                  {lang === 'en' ? 'Clinic Address' : 'முகவரி'}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-forest-900/80">
                  {t(clinicInfo.address)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-100/70 text-gold-600">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-forest-950">
                  {lang === 'en' ? 'Phone' : 'தொலைபேசி'}
                </h2>
                <a
                  href={clinicInfo.phoneHref}
                  className="mt-1 inline-block text-lg font-bold text-forest-800 transition-colors hover:text-gold-600"
                >
                  {clinicInfo.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-100/70 text-gold-600">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-forest-950">
                  {lang === 'en' ? 'Visiting Hours' : 'நேரம்'}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-forest-900/80">
                  {t(clinicInfo.hours)}
                </p>
              </div>
            </div>
          </div>

          <div className="hidden gap-3 sm:grid sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <motion.a
              whileTap={{ scale: 0.98 }}
              href={clinicInfo.phoneHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-900 px-5 py-3 text-sm font-semibold text-gold-400 transition-colors hover:bg-forest-800"
            >
              <Phone className="h-4 w-4" />
              <span>{lang === 'en' ? 'Call Now' : 'அழைக்க'}</span>
            </motion.a>

            <motion.a
              whileTap={{ scale: 0.98 }}
              href={clinicInfo.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{lang === 'en' ? 'WhatsApp' : 'வாட்ஸ்அப்'}</span>
            </motion.a>
          </div>
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: EASE_CALM }}
          className="overflow-hidden rounded-3xl border border-forest-900/10 bg-white shadow-sm lg:col-span-7"
        >
          <iframe
            title="Smile Wellness Center Sivakasi Map"
            src="https://www.google.com/maps?q=No.1085,+P.K.N.+Road,+Solai+Colony,+Sivakasi+626189&output=embed"
            className="h-72 w-full border-0 sm:h-80 lg:h-full lg:min-h-[360px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </div>
  );
}
