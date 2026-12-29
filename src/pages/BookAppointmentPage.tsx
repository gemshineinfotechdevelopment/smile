import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { DURATION, EASE_CALM, EASE_SNAPPY } from '../motion/tokens';

const TIME_SLOTS = [
  { value: 'Morning (9:30 AM – 1:00 PM)', ta: 'காலை (9:30 AM – 1:00 PM)' },
  { value: 'Afternoon (2:00 PM – 5:00 PM)', ta: 'மதியம் (2:00 PM – 5:00 PM)' },
  { value: 'Evening (5:00 PM – 8:00 PM)', ta: 'மாலை (5:00 PM – 8:00 PM)' },
];

export default function BookAppointmentPage() {
  const { lang, t } = useLanguage();
  const { therapies, clinicInfo } = useSiteData();
  const [searchParams] = useSearchParams();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [therapy, setTherapy] = useState(
    searchParams.get('therapy') || therapies[0]?.id || 'chiropractic'
  );
  const [condition, setCondition] = useState(searchParams.get('condition') || '');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0].value);
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [bookingId, setBookingId] = useState('');

  const selectedTherapyObj = therapies.find((item) => item.id === therapy);
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      const response = await fetch(`${apiUrl}/appointments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          therapy,
          condition,
          preferredDate,
          preferredTime,
          notes,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Could not submit appointment.');
      }

      setBookingId(data.appointment?._id || 'CONFIRMED');
      setName('');
      setPhone('');
      setCondition('');
      setPreferredDate('');
      setNotes('');
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to reach the booking server. Please call 90879 08081.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left Info Column */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: EASE_CALM }}
          className="lg:col-span-5"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-gold-600 uppercase">
            <CalendarCheck className="h-4 w-4" />
            {lang === 'en' ? 'Prior Appointment' : 'முன்பதிவு'}
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-forest-950 sm:text-4xl">
            {lang === 'en' ? 'Book Your Healing Session' : 'இன்றே முன்பதிவு செய்யுங்கள்'}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-forest-900/75">
            {lang === 'en'
              ? 'Reserve your consultation or therapy slot at Smile Wellness Center, Sivakasi. Our team will confirm your session promptly.'
              : 'சிவகாசி Smile Wellness Center-ல் உங்கள் ஆலோசனை அல்லது சிகிச்சை நேரத்தை முன்பதிவு செய்யுங்கள். எங்கள் குழு விரைவில் உறுதிப்படுத்தும்.'}
          </p>

          <div className="mt-6 space-y-4 rounded-2xl border border-forest-900/10 bg-white p-6 shadow-2xs">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
              <div>
                <h2 className="text-sm font-bold text-forest-950">
                  {lang === 'en' ? 'Clinic Hours' : 'நேரம்'}
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-forest-900/75">
                  {t(clinicInfo.hours)}
                </p>
              </div>
            </div>

            <div className="border-t border-forest-900/10 pt-4">
              <p className="text-xs font-semibold text-forest-900/70">
                {lang === 'en' ? 'Prefer Direct Call or WhatsApp?' : 'நேரடியாக அழைக்க / வாட்ஸ்அப்:'}
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <motion.a
                  whileTap={{ scale: 0.97 }}
                  href={clinicInfo.phoneHref}
                  className="inline-flex items-center gap-1.5 rounded-full bg-forest-900 px-4 py-2 text-xs font-bold text-gold-400 transition-colors hover:bg-forest-800"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {clinicInfo.phoneDisplay}
                </motion.a>
                <motion.a
                  whileTap={{ scale: 0.97 }}
                  href={clinicInfo.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-800"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Booking Form */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE_CALM }}
          className="lg:col-span-7"
        >
          <div className="rounded-3xl border border-forest-900/10 bg-white p-6 shadow-sm sm:p-8">
            <AnimatePresence mode="wait">
              {bookingId ? (
                <motion.div
                  key="confirmed"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: EASE_CALM }}
                  className="py-8 text-center"
                >
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.32, delay: 0.06, ease: EASE_CALM }}
                  >
                    <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
                  </motion.div>
                  <h2 className="mt-4 font-display text-2xl font-bold text-forest-950">
                    {lang === 'en'
                      ? 'Appointment Request Received!'
                      : 'முன்பதிவு விண்ணப்பம் பெறப்பட்டது!'}
                  </h2>
                  <p className="mt-2 text-sm text-forest-900/75">
                    {lang === 'en'
                      ? `Reference ID: ${bookingId}. Our Sivakasi clinic team will confirm your slot shortly.`
                      : `குறிப்பு எண்: ${bookingId}. எங்கள் மையம் விரைவில் உங்களைத் தொடர்பு கொண்டு உறுதி செய்யும்.`}
                  </p>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setBookingId('')}
                    className="mt-6 cursor-pointer rounded-full bg-forest-900 px-6 py-2.5 text-sm font-semibold text-gold-400 transition-colors hover:bg-forest-800"
                  >
                    {lang === 'en' ? 'Book Another Session' : 'மற்றொரு முன்பதிவு'}
                  </motion.button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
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
                        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800">
                          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          <span>{errorMsg}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                        {lang === 'en' ? 'Patient Name *' : 'பெயர் *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={lang === 'en' ? 'Enter full name' : 'முழுப் பெயர்'}
                        className="w-full rounded-xl border border-forest-900/15 bg-cream-50/50 px-3.5 py-2.5 text-sm transition-colors duration-200 focus:border-gold-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                        {lang === 'en' ? 'Phone / WhatsApp Number *' : 'தொலைபேசி எண் *'}
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="98765 43210"
                        className="w-full rounded-xl border border-forest-900/15 bg-cream-50/50 px-3.5 py-2.5 text-sm transition-colors duration-200 focus:border-gold-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                      {lang === 'en' ? 'Select Therapy *' : 'சிகிச்சை முறையைத் தேர்ந்தெடுக்கவும் *'}
                    </label>
                    <select
                      value={therapy}
                      onChange={(e) => setTherapy(e.target.value)}
                      className="w-full rounded-xl border border-forest-900/15 bg-cream-50/50 px-3.5 py-2.5 text-sm transition-colors duration-200 focus:border-gold-500 focus:bg-white focus:outline-none"
                    >
                      {therapies.map((item) => (
                        <option key={item.id} value={item.id}>
                          {t(item.name)}
                        </option>
                      ))}
                    </select>
                    <AnimatePresence>
                      {selectedTherapyObj?.priorBookingRequired && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: EASE_CALM }}
                          className="mt-1.5 overflow-hidden text-xs font-medium text-gold-600"
                        >
                          {lang === 'en'
                            ? `${t(selectedTherapyObj.name)} requires prior appointment confirmation.`
                            : `${t(selectedTherapyObj.name)} சிகிச்சைக்கு முன்பதிவு அவசியம்.`}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                      {lang === 'en' ? 'Pain Area or Health Concern' : 'வலி அல்லது உடல்நலப் பிரச்சனை'}
                    </label>
                    <input
                      type="text"
                      value={condition}
                      onChange={(e) => setCondition(e.target.value)}
                      placeholder={
                        lang === 'en'
                          ? 'e.g. Lower back pain, Sciatica, Migraine'
                          : 'எ.கா. முதுகு வலி, சயாட்டிக் வலி, தலைவலி'
                      }
                      className="w-full rounded-xl border border-forest-900/15 bg-cream-50/50 px-3.5 py-2.5 text-sm transition-colors duration-200 focus:border-gold-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                        {lang === 'en' ? 'Preferred Date *' : 'விரும்பும் தேதி *'}
                      </label>
                      <input
                        type="date"
                        required
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full rounded-xl border border-forest-900/15 bg-cream-50/50 px-3.5 py-2.5 text-sm transition-colors duration-200 focus:border-gold-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                        {lang === 'en' ? 'Preferred Time Slot *' : 'விரும்பும் நேரம் *'}
                      </label>
                      <select
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full rounded-xl border border-forest-900/15 bg-cream-50/50 px-3.5 py-2.5 text-sm transition-colors duration-200 focus:border-gold-500 focus:bg-white focus:outline-none"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot.value} value={slot.value}>
                            {lang === 'en' ? slot.value : slot.ta}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                      {lang === 'en' ? 'Additional Notes (Optional)' : 'கூடுதல் விவரங்கள்'}
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        lang === 'en'
                          ? 'Duration of pain, age, or any special requirements...'
                          : 'எத்தனை நாட்களாக வலி உள்ளது, வயது போன்ற விவரங்கள்...'
                      }
                      className="w-full rounded-xl border border-forest-900/15 bg-cream-50/50 px-3.5 py-2.5 text-sm transition-colors duration-200 focus:border-gold-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={submitting}
                    whileHover={{ y: submitting ? 0 : -1 }}
                    whileTap={{ scale: submitting ? 1 : 0.985 }}
                    transition={{ duration: DURATION.micro, ease: EASE_SNAPPY }}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-forest-900 to-forest-800 px-6 py-3.5 text-sm font-bold text-gold-400 shadow-md transition-all duration-200 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>
                      {submitting
                        ? lang === 'en'
                          ? 'Submitting Request...'
                          : 'பதிவு செய்யப்படுகிறது...'
                        : lang === 'en'
                          ? 'Confirm Appointment Request'
                          : 'முன்பதிவை உறுதி செய்யுங்கள்'}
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
