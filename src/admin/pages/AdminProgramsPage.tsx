import { useState, type FormEvent } from 'react';
import { CheckCircle2, Edit3, Plus, Trash2, X } from 'lucide-react';
import type { BiText } from '../../context/LanguageContext';
import { useSiteData, type ManagedProgram } from '../../context/SiteDataContext';
import { useAdmin } from '../AdminContext';

export default function AdminProgramsPage() {
  const { authHeaders } = useAdmin();
  const { programs, therapies, addProgram, updateProgram, deleteProgram } = useSiteData();

  const [formOpen, setFormOpen] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);

  const [titleEn, setTitleEn] = useState('');
  const [titleTa, setTitleTa] = useState('');
  const [subtitleEn, setSubtitleEn] = useState('');
  const [subtitleTa, setSubtitleTa] = useState('');
  const [recEn, setRecEn] = useState('');
  const [recTa, setRecTa] = useState('');
  const [focusAreas, setFocusAreas] = useState<BiText[]>([{ en: '', ta: '' }]);
  const [includedTherapies, setIncludedTherapies] = useState<string[]>([]);

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const openCreate = () => {
    setEditingSlug(null);
    setTitleEn('');
    setTitleTa('');
    setSubtitleEn('');
    setSubtitleTa('');
    setRecEn('');
    setRecTa('');
    setFocusAreas([{ en: '', ta: '' }]);
    setIncludedTherapies([]);
    setFeedback('');
    setErrorMsg('');
    setFormOpen(true);
  };

  const openEdit = (item: ManagedProgram) => {
    setEditingSlug(item.slug);
    setTitleEn(item.title.en);
    setTitleTa(item.title.ta);
    setSubtitleEn(item.subtitle.en);
    setSubtitleTa(item.subtitle.ta);
    setRecEn(item.recommendedFor.en);
    setRecTa(item.recommendedFor.ta);
    setFocusAreas(item.focusAreas.length > 0 ? item.focusAreas : [{ en: '', ta: '' }]);
    setIncludedTherapies(item.includedTherapies);
    setFeedback('');
    setErrorMsg('');
    setFormOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTherapy = (therapyId: string) => {
    setIncludedTherapies((prev) =>
      prev.includes(therapyId)
        ? prev.filter((id) => id !== therapyId)
        : [...prev, therapyId]
    );
  };

  const updateFocus = (idx: number, key: 'en' | 'ta', value: string) => {
    setFocusAreas((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [key]: value } : row))
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback('');
    setErrorMsg('');

    const cleanFocus = focusAreas
      .filter((f) => f.en.trim() || f.ta.trim())
      .map((f) => ({ en: f.en.trim() || f.ta.trim(), ta: f.ta.trim() || f.en.trim() }));

    const payload = {
      title: { en: titleEn.trim(), ta: titleTa.trim() || titleEn.trim() },
      subtitle: { en: subtitleEn.trim(), ta: subtitleTa.trim() || subtitleEn.trim() },
      recommendedFor: { en: recEn.trim(), ta: recTa.trim() || recEn.trim() },
      focusAreas: cleanFocus,
      includedTherapies,
    };

    try {
      if (editingSlug) {
        await updateProgram(editingSlug, payload, authHeaders);
        setFeedback('Program updated in MongoDB Atlas.');
      } else {
        await addProgram(payload, authHeaders);
        setFeedback('New program added to MongoDB Atlas.');
      }
      setFormOpen(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save program.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: ManagedProgram) => {
    if (!window.confirm(`Delete "${item.title.en}"?`)) return;
    setFeedback('');
    setErrorMsg('');
    try {
      await deleteProgram(item.slug, authHeaders);
      setFeedback(`Deleted "${item.title.en}" from MongoDB Atlas.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to delete program.');
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-forest-950 sm:text-3xl">
            Manage Programs ({programs.length})
          </h1>
          <p className="mt-1 text-sm text-forest-900/70">
            Create or edit curated wellness programs shown on the public Programs page.
          </p>
        </div>

        <button
          type="button"
          onClick={() => (formOpen ? setFormOpen(false) : openCreate())}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-forest-900 px-5 py-2.5 text-sm font-bold text-gold-400 shadow-sm hover:bg-forest-800"
        >
          {formOpen ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          <span>{formOpen ? 'Close Form' : 'Add Program'}</span>
        </button>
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

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-3xl border border-forest-900/10 bg-white p-5 shadow-sm sm:p-7"
        >
          <h2 className="font-display text-lg font-bold text-forest-950">
            {editingSlug ? 'Edit Program' : 'Add New Program'}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-forest-900">
                Program Title (English) *
              </label>
              <input
                type="text"
                required
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-forest-900">
                Program Title (Tamil) *
              </label>
              <input
                type="text"
                required
                value={titleTa}
                onChange={(e) => setTitleTa(e.target.value)}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-forest-900">
                Subtitle (English) *
              </label>
              <input
                type="text"
                required
                value={subtitleEn}
                onChange={(e) => setSubtitleEn(e.target.value)}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-forest-900">
                Subtitle (Tamil) *
              </label>
              <input
                type="text"
                required
                value={subtitleTa}
                onChange={(e) => setSubtitleTa(e.target.value)}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-forest-900">
                Ideal For (English) *
              </label>
              <textarea
                rows={2}
                required
                value={recEn}
                onChange={(e) => setRecEn(e.target.value)}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-forest-900">
                Ideal For (Tamil) *
              </label>
              <textarea
                rows={2}
                required
                value={recTa}
                onChange={(e) => setRecTa(e.target.value)}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Focus Areas */}
          <div className="space-y-2.5 border-t border-forest-900/10 pt-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-forest-900">Focus Areas</p>
              <button
                type="button"
                onClick={() => setFocusAreas((prev) => [...prev, { en: '', ta: '' }])}
                className="cursor-pointer text-xs font-semibold text-gold-600 hover:text-forest-900"
              >
                + Add Point
              </button>
            </div>

            {focusAreas.map((area, idx) => (
              <div key={idx} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                <input
                  type="text"
                  value={area.en}
                  onChange={(e) => updateFocus(idx, 'en', e.target.value)}
                  placeholder="Focus area (English)"
                  className="rounded-xl border border-forest-900/15 bg-cream-50/40 px-3 py-2 text-sm focus:border-gold-500 focus:outline-none"
                />
                <input
                  type="text"
                  value={area.ta}
                  onChange={(e) => updateFocus(idx, 'ta', e.target.value)}
                  placeholder="Focus area (Tamil)"
                  className="rounded-xl border border-forest-900/15 bg-cream-50/40 px-3 py-2 text-sm focus:border-gold-500 focus:outline-none"
                />
                {focusAreas.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setFocusAreas((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="cursor-pointer rounded-xl px-2.5 py-2 text-red-600 hover:bg-red-50"
                    aria-label="Remove focus area"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Included Therapies */}
          <div className="border-t border-forest-900/10 pt-4">
            <p className="mb-2 text-xs font-bold text-forest-900">Included Therapies</p>
            <div className="flex flex-wrap gap-2">
              {therapies.map((t) => {
                const checked = includedTherapies.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleTherapy(t.id)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      checked
                        ? 'bg-forest-900 text-gold-400'
                        : 'border border-forest-900/15 bg-cream-50 text-forest-900 hover:bg-forest-50'
                    }`}
                  >
                    {t.name.en}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="cursor-pointer rounded-full border border-forest-900/15 px-5 py-2 text-xs font-semibold text-forest-900 hover:bg-forest-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="cursor-pointer rounded-full bg-forest-900 px-6 py-2 text-xs font-bold text-gold-400 hover:bg-forest-800 disabled:opacity-60"
            >
              {saving ? 'Saving...' : editingSlug ? 'Update Program' : 'Save Program'}
            </button>
          </div>
        </form>
      )}

      {/* Programs List */}
      <div className="grid gap-4 lg:grid-cols-2">
        {programs.map((program) => (
          <div
            key={program.slug}
            className="flex flex-col justify-between rounded-2xl border border-forest-900/10 bg-white p-5 shadow-2xs"
          >
            <div>
              <span className="text-[11px] font-semibold text-gold-600 uppercase">
                {program.subtitle.en}
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-forest-950">
                {program.title.en}
              </h3>
              <p className="text-xs text-forest-900/65">{program.title.ta}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {program.includedTherapies.map((tid) => (
                  <span
                    key={tid}
                    className="rounded-full bg-forest-50 px-2.5 py-0.5 text-[11px] font-medium text-forest-800"
                  >
                    {tid}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs text-forest-900/75">
                <strong>Ideal for:</strong> {program.recommendedFor.en}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-end gap-2 border-t border-forest-900/10 pt-3">
              <button
                type="button"
                onClick={() => openEdit(program)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-forest-800 hover:bg-forest-50"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(program)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
