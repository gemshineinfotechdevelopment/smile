import { useState, type FormEvent } from 'react';
import { CheckCircle2, Save } from 'lucide-react';
import { useSiteData, type ClinicSettingsData } from '../../context/SiteDataContext';
import { useAdmin } from '../AdminContext';

export default function SettingsPage() {
  const { authHeaders } = useAdmin();
  const { clinicInfo, saveSettings } = useSiteData();

  const [form, setForm] = useState<ClinicSettingsData>({
    name: clinicInfo.name,
    motto: clinicInfo.motto,
    tagline: clinicInfo.tagline,
    secondaryTagline: clinicInfo.secondaryTagline,
    address: clinicInfo.address,
    phoneDisplay: clinicInfo.phoneDisplay,
    whatsappNumber: clinicInfo.whatsappNumber,
    hours: clinicInfo.hours,
  });

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const updateBi = (
    field: 'name' | 'motto' | 'tagline' | 'secondaryTagline' | 'address' | 'hours',
    langKey: 'en' | 'ta',
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: {
        ...prev[field],
        [langKey]: value,
      },
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback('');
    setErrorMsg('');

    try {
      const res = await saveSettings(form, authHeaders);
      setFeedback(
        res.savedTo === 'database'
          ? 'Settings saved to MongoDB Atlas and applied across the website.'
          : 'Settings saved locally in this browser and applied across the website.'
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-forest-950 sm:text-3xl">
          Clinic Settings
        </h1>
        <p className="mt-1 text-sm text-forest-900/70">
          Update clinic contact details, visiting hours, address, and hero taglines across all pages.
        </p>
      </div>

      {feedback && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>{feedback}</span>
        </div>
      )}

      {errorMsg && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
          {errorMsg}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-3xl border border-forest-900/10 bg-white p-6 shadow-sm sm:p-8"
      >
        {/* Contact Info */}
        <div>
          <h2 className="font-display text-lg font-bold text-forest-950">
            Phone & WhatsApp
          </h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                Display Phone Number *
              </label>
              <input
                type="text"
                required
                value={form.phoneDisplay}
                onChange={(e) => setForm({ ...form, phoneDisplay: e.target.value })}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                WhatsApp Number (with country code) *
              </label>
              <input
                type="text"
                required
                value={form.whatsappNumber}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                placeholder="919087908081"
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Clinic Name & Motto */}
        <div className="grid gap-4 border-t border-forest-900/10 pt-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-forest-900">
              Clinic Name (English) *
            </label>
            <input
              type="text"
              required
              value={form.name.en}
              onChange={(e) => updateBi('name', 'en', e.target.value)}
              className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-forest-900">
              Clinic Name (Tamil) *
            </label>
            <input
              type="text"
              required
              value={form.name.ta}
              onChange={(e) => updateBi('name', 'ta', e.target.value)}
              className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-forest-900">
              Motto (English) *
            </label>
            <input
              type="text"
              required
              value={form.motto.en}
              onChange={(e) => updateBi('motto', 'en', e.target.value)}
              className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-forest-900">
              Motto (Tamil) *
            </label>
            <input
              type="text"
              required
              value={form.motto.ta}
              onChange={(e) => updateBi('motto', 'ta', e.target.value)}
              className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Hero Tagline */}
        <div className="grid gap-4 border-t border-forest-900/10 pt-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-forest-900">
              Hero Headline (English) *
            </label>
            <input
              type="text"
              required
              value={form.tagline.en}
              onChange={(e) => updateBi('tagline', 'en', e.target.value)}
              className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-forest-900">
              Hero Headline (Tamil) *
            </label>
            <input
              type="text"
              required
              value={form.tagline.ta}
              onChange={(e) => updateBi('tagline', 'ta', e.target.value)}
              className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Address & Hours */}
        <div className="grid gap-4 border-t border-forest-900/10 pt-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-forest-900">
              Address (English) *
            </label>
            <textarea
              rows={2}
              required
              value={form.address.en}
              onChange={(e) => updateBi('address', 'en', e.target.value)}
              className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-forest-900">
              Address (Tamil) *
            </label>
            <textarea
              rows={2}
              required
              value={form.address.ta}
              onChange={(e) => updateBi('address', 'ta', e.target.value)}
              className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-forest-900">
              Visiting Hours (English) *
            </label>
            <input
              type="text"
              required
              value={form.hours.en}
              onChange={(e) => updateBi('hours', 'en', e.target.value)}
              className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-forest-900">
              Visiting Hours (Tamil) *
            </label>
            <input
              type="text"
              required
              value={form.hours.ta}
              onChange={(e) => updateBi('hours', 'ta', e.target.value)}
              className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-forest-900 px-6 py-3 text-sm font-bold text-gold-400 shadow-sm hover:bg-forest-800 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? 'Saving...' : 'Save Clinic Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
