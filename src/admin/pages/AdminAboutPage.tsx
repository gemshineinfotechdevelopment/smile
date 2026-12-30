import { useState, type FormEvent } from 'react';
import { CheckCircle2, Plus, Save, Trash2 } from 'lucide-react';
import {
  useSiteData,
  type AboutContentData,
} from '../../context/SiteDataContext';
import { useAdmin } from '../AdminContext';

export default function AdminAboutPage() {
  const { authHeaders } = useAdmin();
  const { about, saveAbout } = useSiteData();

  const [form, setForm] = useState<AboutContentData>(about);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const updateBi = (
    field: 'badge' | 'introParagraph1' | 'introParagraph2' | 'sanctuaryQuote',
    langKey: 'en' | 'ta',
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: { ...prev[field], [langKey]: value },
    }));
  };

  const updateValueCard = (
    idx: number,
    section: 'title' | 'desc',
    langKey: 'en' | 'ta',
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      values: prev.values.map((v, i) =>
        i === idx ? { ...v, [section]: { ...v[section], [langKey]: value } } : v
      ),
    }));
  };

  const updateWhy = (
    idx: number,
    section: 'title' | 'description',
    langKey: 'en' | 'ta',
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      whyChooseUs: prev.whyChooseUs.map((w, i) =>
        i === idx ? { ...w, [section]: { ...w[section], [langKey]: value } } : w
      ),
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback('');
    setErrorMsg('');

    try {
      const res = await saveAbout(form, authHeaders);
      setFeedback(
        res.savedTo === 'database'
          ? 'About page content saved to MongoDB Atlas.'
          : 'About page content saved locally.'
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save About page content.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-forest-950 sm:text-3xl">
          About Page Content
        </h1>
        <p className="mt-1 text-sm text-forest-900/70">
          Update the text, core values, and "Why Choose Us" pillars shown on the public About & Home pages.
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
        {/* Intro Copy */}
        <div className="space-y-4">
          <h2 className="font-display text-lg font-bold text-forest-950">
            Introduction
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-forest-900">
                Section Label (English)
              </label>
              <input
                type="text"
                value={form.badge.en}
                onChange={(e) => updateBi('badge', 'en', e.target.value)}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-forest-900">
                Section Label (Tamil)
              </label>
              <input
                type="text"
                value={form.badge.ta}
                onChange={(e) => updateBi('badge', 'ta', e.target.value)}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-forest-900">
                Paragraph 1 (English)
              </label>
              <textarea
                rows={4}
                value={form.introParagraph1.en}
                onChange={(e) => updateBi('introParagraph1', 'en', e.target.value)}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-forest-900">
                Paragraph 1 (Tamil)
              </label>
              <textarea
                rows={4}
                value={form.introParagraph1.ta}
                onChange={(e) => updateBi('introParagraph1', 'ta', e.target.value)}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-forest-900">
                Paragraph 2 (English)
              </label>
              <textarea
                rows={4}
                value={form.introParagraph2.en}
                onChange={(e) => updateBi('introParagraph2', 'en', e.target.value)}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-forest-900">
                Paragraph 2 (Tamil)
              </label>
              <textarea
                rows={4}
                value={form.introParagraph2.ta}
                onChange={(e) => updateBi('introParagraph2', 'ta', e.target.value)}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-forest-900">
                Image Caption Quote (English)
              </label>
              <input
                type="text"
                value={form.sanctuaryQuote.en}
                onChange={(e) => updateBi('sanctuaryQuote', 'en', e.target.value)}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-forest-900">
                Image Caption Quote (Tamil)
              </label>
              <input
                type="text"
                value={form.sanctuaryQuote.ta}
                onChange={(e) => updateBi('sanctuaryQuote', 'ta', e.target.value)}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="space-y-4 border-t border-forest-900/10 pt-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-forest-950">
              Core Values ({form.values.length})
            </h2>
            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  values: [
                    ...prev.values,
                    { title: { en: '', ta: '' }, desc: { en: '', ta: '' } },
                  ],
                }))
              }
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-gold-600 hover:text-forest-900"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Value</span>
            </button>
          </div>

          <div className="space-y-3">
            {form.values.map((val, idx) => (
              <div
                key={idx}
                className="space-y-2.5 rounded-2xl border border-forest-900/10 bg-cream-50/40 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-forest-900">Value #{idx + 1}</span>
                  {form.values.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          values: prev.values.filter((_, i) => i !== idx),
                        }))
                      }
                      className="cursor-pointer rounded-lg p-1 text-red-600 hover:bg-red-50"
                      aria-label="Remove value"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <input
                    type="text"
                    value={val.title.en}
                    onChange={(e) => updateValueCard(idx, 'title', 'en', e.target.value)}
                    placeholder="Title (English)"
                    className="rounded-xl border border-forest-900/15 bg-white px-3 py-2 text-sm focus:border-gold-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={val.title.ta}
                    onChange={(e) => updateValueCard(idx, 'title', 'ta', e.target.value)}
                    placeholder="Title (Tamil)"
                    className="rounded-xl border border-forest-900/15 bg-white px-3 py-2 text-sm focus:border-gold-500 focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={val.desc.en}
                    onChange={(e) => updateValueCard(idx, 'desc', 'en', e.target.value)}
                    placeholder="Description (English)"
                    className="rounded-xl border border-forest-900/15 bg-white px-3 py-2 text-sm focus:border-gold-500 focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={val.desc.ta}
                    onChange={(e) => updateValueCard(idx, 'desc', 'ta', e.target.value)}
                    placeholder="Description (Tamil)"
                    className="rounded-xl border border-forest-900/15 bg-white px-3 py-2 text-sm focus:border-gold-500 focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us Pillars */}
        <div className="space-y-4 border-t border-forest-900/10 pt-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-forest-950">
              Why Choose Us Pillars ({form.whyChooseUs.length})
            </h2>
            <button
              type="button"
              onClick={() =>
                setForm((prev) => ({
                  ...prev,
                  whyChooseUs: [
                    ...prev.whyChooseUs,
                    { title: { en: '', ta: '' }, description: { en: '', ta: '' } },
                  ],
                }))
              }
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-gold-600 hover:text-forest-900"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Pillar</span>
            </button>
          </div>

          <div className="space-y-3">
            {form.whyChooseUs.map((item, idx) => (
              <div
                key={idx}
                className="space-y-2.5 rounded-2xl border border-forest-900/10 bg-cream-50/40 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-forest-900">Pillar #{idx + 1}</span>
                  {form.whyChooseUs.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          whyChooseUs: prev.whyChooseUs.filter((_, i) => i !== idx),
                        }))
                      }
                      className="cursor-pointer rounded-lg p-1 text-red-600 hover:bg-red-50"
                      aria-label="Remove pillar"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <input
                    type="text"
                    value={item.title.en}
                    onChange={(e) => updateWhy(idx, 'title', 'en', e.target.value)}
                    placeholder="Title (English)"
                    className="rounded-xl border border-forest-900/15 bg-white px-3 py-2 text-sm focus:border-gold-500 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={item.title.ta}
                    onChange={(e) => updateWhy(idx, 'title', 'ta', e.target.value)}
                    placeholder="Title (Tamil)"
                    className="rounded-xl border border-forest-900/15 bg-white px-3 py-2 text-sm focus:border-gold-500 focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={item.description.en}
                    onChange={(e) => updateWhy(idx, 'description', 'en', e.target.value)}
                    placeholder="Description (English)"
                    className="rounded-xl border border-forest-900/15 bg-white px-3 py-2 text-sm focus:border-gold-500 focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={item.description.ta}
                    onChange={(e) => updateWhy(idx, 'description', 'ta', e.target.value)}
                    placeholder="Description (Tamil)"
                    className="rounded-xl border border-forest-900/15 bg-white px-3 py-2 text-sm focus:border-gold-500 focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-forest-900 px-6 py-3 text-sm font-bold text-gold-400 shadow-sm hover:bg-forest-800 disabled:opacity-60 sm:w-auto"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? 'Saving...' : 'Save About Page'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
