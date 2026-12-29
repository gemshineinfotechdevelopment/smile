import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { DURATION, EASE_CALM, EASE_SNAPPY } from '../motion/tokens';

export default function ContactPage() {
  const { lang, t } = useLanguage();
  const { clinicInfo } = useSiteData();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      const response = await fetch(`${apiUrl}/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, subject, message }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Could not send message.');
      }

      setSent(true);
      setName('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to send message right now. Please call 90879 08081.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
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
        <h1 className="mt-2 font-display text-3xl font-bold text-forest-950 sm:text-4xl">
          {lang === 'en' ? 'Contact Smile Wellness Center' : 'Smile Wellness Center தொடர்பு'}
        </h1>
        <p className="mt-3 text-base text-forest-900/75">
          {lang === 'en'
            ? 'Have questions about Chiropractic, Scalp Acupuncture, Raja Varma, or Reflexology? Reach out by phone, WhatsApp, or visit our Sivakasi clinic.'
            : 'சிகிச்சைகள் குறித்த சந்தேகங்கள் அல்லது ஆலோசனைகளுக்கு எங்கள் சிவகாசி மையத்தைத் தொடர்பு கொள்ளுங்கள்.'}
        </p>
      </motion.div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Clinic Details + Map */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: EASE_CALM }}
          className="space-y-6 lg:col-span-5"
        >
          <div className="space-y-5 rounded-3xl border border-forest-900/10 bg-white p-6 shadow-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
              <div>
                <h2 className="text-sm font-bold text-forest-950">
                  {lang === 'en' ? 'Clinic Address' : 'முகவரி'}
                </h2>
                <p className="mt-1 text-sm text-forest-900/80">{t(clinicInfo.address)}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
              <div>
                <h2 className="text-sm font-bold text-forest-950">
                  {lang === 'en' ? 'Phone' : 'தொலைபேசி'}
                </h2>
                <a
                  href={clinicInfo.phoneHref}
                  className="mt-1 inline-block text-base font-bold text-forest-800 transition-colors hover:text-gold-600"
                >
                  {clinicInfo.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
              <div>
                <h2 className="text-sm font-bold text-forest-950">
                  {lang === 'en' ? 'Visiting Hours' : 'நேரம்'}
                </h2>
                <p className="mt-1 text-sm text-forest-900/80">{t(clinicInfo.hours)}</p>
              </div>
            </div>

            <motion.a
              whileTap={{ scale: 0.98 }}
              href={clinicInfo.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{lang === 'en' ? 'Message on WhatsApp' : 'வாட்ஸ்அப்பில் தொடர்பு கொள்ள'}</span>
            </motion.a>
          </div>

          <div className="overflow-hidden rounded-3xl border border-forest-900/10 bg-white shadow-sm">
            <iframe
              title="Smile Wellness Center Sivakasi Map"
              src="https://www.google.com/maps?q=No.1085,+P.K.N.+Road,+Solai+Colony,+Sivakasi+626189&output=embed"
              className="h-64 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: EASE_CALM }}
          className="lg:col-span-7"
        >
          <div className="rounded-3xl border border-forest-900/10 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-2xl font-bold text-forest-950">
              {lang === 'en' ? 'Send Us an Inquiry' : 'செய்தி அனுப்புங்கள்'}
            </h2>
            <p className="mt-1 text-sm text-forest-900/70">
              {lang === 'en'
                ? 'We typically respond within a few hours during clinic hours.'
                : 'சிகிச்சை நேரங்களில் விரைவில் பதில் அளிக்கப்படும்.'}
            </p>

            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: EASE_CALM }}
                  className="mt-6 rounded-2xl bg-forest-50 p-6 text-center"
                >
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                  <h3 className="mt-3 font-display text-xl font-bold text-forest-950">
                    {lang === 'en' ? 'Message Sent Successfully!' : 'செய்தி வெற்றிகரமாக அனுப்பப்பட்டது!'}
                  </h3>
                  <p className="mt-1 text-sm text-forest-900/75">
                    {lang === 'en'
                      ? 'Thank you for reaching out. Our team will get back to you soon.'
                      : 'தொடர்பு கொண்டமைக்கு நன்றி. விரைவில் உங்களைத் தொடர்பு கொள்வோம்.'}
                  </p>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSent(false)}
                    className="mt-5 cursor-pointer rounded-full bg-forest-900 px-5 py-2 text-xs font-semibold text-gold-400 transition-colors hover:bg-forest-800"
                  >
                    {lang === 'en' ? 'Send Another Message' : 'மற்றொரு செய்தி'}
                  </motion.button>
                </motion.div>
              ) : (
                <motion.form
                  key="inquiry-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-4"
                >
                  <AnimatePresence>
                    {errorMsg && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: EASE_CALM }}
                        className="overflow-hidden"
                      >
                        <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>{errorMsg}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                        {lang === 'en' ? 'Your Name *' : 'பெயர் *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-forest-900/15 bg-cream-50/50 px-3.5 py-2.5 text-sm transition-colors duration-200 focus:border-gold-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                        {lang === 'en' ? 'Phone Number *' : 'தொலைபேசி எண் *'}
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-forest-900/15 bg-cream-50/50 px-3.5 py-2.5 text-sm transition-colors duration-200 focus:border-gold-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                      {lang === 'en' ? 'Subject' : 'தலைப்பு'}
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={
                        lang === 'en'
                          ? 'e.g. Question about Chiropractic or Raja Varma'
                          : 'எ.கா. கைரோபிராக்டிக் அல்லது ராஜ வர்மம் பற்றி'
                      }
                      className="w-full rounded-xl border border-forest-900/15 bg-cream-50/50 px-3.5 py-2.5 text-sm transition-colors duration-200 focus:border-gold-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                      {lang === 'en' ? 'Message *' : 'செய்தி *'}
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-xl border border-forest-900/15 bg-cream-50/50 px-3.5 py-2.5 text-sm transition-colors duration-200 focus:border-gold-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileHover={{ y: submitting ? 0 : -1 }}
                    whileTap={{ scale: submitting ? 1 : 0.985 }}
                    transition={{ duration: DURATION.micro, ease: EASE_SNAPPY }}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-forest-900 px-6 py-3 text-sm font-bold text-gold-400 transition-colors hover:bg-forest-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    <span>
                      {submitting
                        ? lang === 'en'
                          ? 'Sending...'
                          : 'அனுப்பப்படுகிறது...'
                        : lang === 'en'
                          ? 'Send Inquiry'
                          : 'அனுப்பு'}
                    </span>
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
