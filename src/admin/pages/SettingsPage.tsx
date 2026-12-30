import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2, Image as ImageIcon, RotateCcw, Save, Upload } from 'lucide-react';
import BrandLogo from '../../components/BrandLogo';
import {
  DEFAULT_LOGO_SETTINGS,
  useSiteData,
  type ClinicSettingsData,
  type LogoSettingsData,
} from '../../context/SiteDataContext';
import { useAdmin } from '../AdminContext';

const SHAPE_OPTIONS: Array<{ id: LogoSettingsData['shape']; label: string }> = [
  { id: 'circle', label: 'Circle' },
  { id: 'rounded', label: 'Rounded' },
  { id: 'square', label: 'Square' },
];

export default function SettingsPage() {
  const { authHeaders } = useAdmin();
  const { clinicInfo, saveSettings } = useSiteData();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<ClinicSettingsData>({
    name: clinicInfo.name,
    motto: clinicInfo.motto,
    tagline: clinicInfo.tagline,
    secondaryTagline: clinicInfo.secondaryTagline,
    address: clinicInfo.address,
    phoneDisplay: clinicInfo.phoneDisplay,
    whatsappNumber: clinicInfo.whatsappNumber,
    hours: clinicInfo.hours,
    logo: clinicInfo.logo,
  });

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const logo: LogoSettingsData = form.logo ?? DEFAULT_LOGO_SETTINGS;

  const updateLogo = (patch: Partial<LogoSettingsData>) => {
    setForm((prev) => ({
      ...prev,
      logo: {
        ...(prev.logo ?? DEFAULT_LOGO_SETTINGS),
        ...patch,
      },
    }));
  };

  const handleLogoFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please choose a valid image file (PNG, JPG, WebP, or SVG).');
      return;
    }

    if (file.size > 1024 * 1024) {
      setErrorMsg('Logo image must be under 1 MB.');
      return;
    }

    setErrorMsg('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateLogo({ url: reader.result });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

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
          ? 'Settings & logo saved to MongoDB Atlas and applied across the website.'
          : 'Settings & logo saved locally in this browser and applied across the website.'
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
          Adjust the website logo and update clinic contact details, visiting hours, address, and taglines across all pages.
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
        className="space-y-6 rounded-3xl border border-forest-900/10 bg-white p-5 shadow-sm sm:p-8"
      >
        {/* Website Logo Adjustment */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ImageIcon className="h-5 w-5 text-gold-600" />
              <h2 className="font-display text-lg font-bold text-forest-950">
                Website Logo Adjustment
              </h2>
            </div>
            <button
              type="button"
              onClick={() => updateLogo(DEFAULT_LOGO_SETTINGS)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-forest-900/15 bg-cream-50 px-3 py-1.5 text-xs font-semibold text-forest-900 hover:bg-forest-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Logo</span>
            </button>
          </div>

          {/* Live Previews (Light Header & Dark Footer) */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl border border-forest-900/10 bg-cream-50 p-4">
              <BrandLogo
                overrideLogo={logo}
                alt="Header logo preview"
                borderClassName="border-2 border-gold-500/60"
              />
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-forest-900">
                  {form.name.en}
                </p>
                <p className="text-[10px] font-medium tracking-wider text-gold-600 uppercase">
                  Header Preview ({logo.size}px)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl bg-forest-950 p-4 text-white">
              <BrandLogo
                overrideLogo={logo}
                alt="Footer logo preview"
                borderClassName="border-2 border-gold-400"
              />
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-white">
                  {form.name.en}
                </p>
                <p className="text-[10px] font-medium tracking-wider text-gold-400 uppercase">
                  Dark / Sidebar Preview
                </p>
              </div>
            </div>
          </div>

          {/* Upload / URL */}
          <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                Custom Logo URL (leave empty for default logo)
              </label>
              <input
                type="text"
                value={logo.url.startsWith('data:') ? '' : logo.url}
                onChange={(e) => updateLogo({ url: e.target.value })}
                placeholder={
                  logo.url.startsWith('data:')
                    ? 'Uploaded image selected (paste URL to replace)'
                    : 'https://example.com/logo.png'
                }
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-forest-900/15 bg-forest-50 px-4 py-2.5 text-xs font-bold text-forest-900 transition-colors hover:bg-forest-100 sm:w-auto"
              >
                <Upload className="h-4 w-4 text-forest-700" />
                <span>Upload Image</span>
              </button>
            </div>
          </div>

          {/* Size, Shape & Border */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-forest-900/10 bg-cream-50/40 p-3.5">
              <div className="flex items-center justify-between text-xs font-semibold text-forest-900">
                <span>Logo Size</span>
                <span className="font-mono text-gold-600">{logo.size}px</span>
              </div>
              <input
                type="range"
                min={32}
                max={80}
                step={2}
                value={logo.size}
                onChange={(e) => updateLogo({ size: Number(e.target.value) })}
                className="mt-2.5 w-full cursor-pointer accent-forest-800"
              />
              <div className="mt-1 flex justify-between text-[10px] text-forest-900/55">
                <span>Small</span>
                <span>Default</span>
                <span>Large</span>
              </div>
            </div>

            <div className="rounded-2xl border border-forest-900/10 bg-cream-50/40 p-3.5">
              <p className="text-xs font-semibold text-forest-900">Logo Shape</p>
              <div className="mt-2.5 flex gap-1.5">
                {SHAPE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateLogo({ shape: opt.id })}
                    className={`flex-1 cursor-pointer rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-colors ${
                      logo.shape === opt.id
                        ? 'bg-forest-900 text-gold-400'
                        : 'border border-forest-900/15 bg-white text-forest-900 hover:bg-forest-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-forest-900/10 bg-cream-50/40 p-3.5">
              <div>
                <p className="text-xs font-semibold text-forest-900">Gold Border Ring</p>
                <p className="text-[11px] text-forest-900/60">Outline around logo</p>
              </div>
              <input
                type="checkbox"
                checked={logo.showBorder}
                onChange={(e) => updateLogo({ showBorder: e.target.checked })}
                className="h-4 w-4 shrink-0 cursor-pointer accent-forest-800"
              />
            </label>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-forest-900/10 pt-5">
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
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-forest-900 px-6 py-3 text-sm font-bold text-gold-400 shadow-sm hover:bg-forest-800 disabled:opacity-60 sm:w-auto"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? 'Saving...' : 'Save Clinic Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
