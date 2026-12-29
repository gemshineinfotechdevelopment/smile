import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Edit3,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  useSiteData,
  type ManagedTherapy,
  type TherapyInput,
} from '../../context/SiteDataContext';
import { THERAPY_IMAGE_PRESETS } from '../../data/therapiesData';
import { useAdmin } from '../AdminContext';

function parseLinesToBiText(raw: string) {
  return raw
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => ({ en: line, ta: line }));
}

function parseTagsToBiText(raw: string) {
  return raw
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean)
    .map((tag) => ({ en: tag, ta: tag }));
}

export default function AdminTherapiesPage() {
  const { authHeaders } = useAdmin();
  const { therapies, addTherapy, updateTherapy, deleteTherapy } = useSiteData();

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [nameEn, setNameEn] = useState('');
  const [nameTa, setNameTa] = useState('');
  const [badgeEn, setBadgeEn] = useState('');
  const [badgeTa, setBadgeTa] = useState('');
  const [shortDescEn, setShortDescEn] = useState('');
  const [shortDescTa, setShortDescTa] = useState('');
  const [whatIsItEn, setWhatIsItEn] = useState('');
  const [whatIsItTa, setWhatIsItTa] = useState('');
  const [benefitsText, setBenefitsText] = useState('');
  const [suitableForText, setSuitableForText] = useState('');
  const [helpsWithText, setHelpsWithText] = useState('');
  const [imageKey, setImageKey] = useState(THERAPY_IMAGE_PRESETS[0].key);
  const [imageUrl, setImageUrl] = useState('');
  const [priorBookingRequired, setPriorBookingRequired] = useState(false);
  const [highlight, setHighlight] = useState(false);

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const resetForm = () => {
    setEditingId(null);
    setNameEn('');
    setNameTa('');
    setBadgeEn('');
    setBadgeTa('');
    setShortDescEn('');
    setShortDescTa('');
    setWhatIsItEn('');
    setWhatIsItTa('');
    setBenefitsText('');
    setSuitableForText('');
    setHelpsWithText('');
    setImageKey(THERAPY_IMAGE_PRESETS[0].key);
    setImageUrl('');
    setPriorBookingRequired(false);
    setHighlight(false);
  };

  const openCreateForm = () => {
    resetForm();
    setFormOpen(true);
    setFeedback('');
    setErrorMsg('');
  };

  const openEditForm = (item: ManagedTherapy) => {
    setEditingId(item.id);
    setNameEn(item.name.en);
    setNameTa(item.name.ta);
    setBadgeEn(item.badge?.en || '');
    setBadgeTa(item.badge?.ta || '');
    setShortDescEn(item.shortDesc.en);
    setShortDescTa(item.shortDesc.ta);
    setWhatIsItEn(item.whatIsIt.en);
    setWhatIsItTa(item.whatIsIt.ta);
    setBenefitsText(item.benefits.map((b) => b.en).join('\n'));
    setSuitableForText(item.suitableFor.map((s) => s.en).join('\n'));
    setHelpsWithText(item.helpsWith.map((h) => h.en).join(', '));
    setImageKey(item.imageKey || THERAPY_IMAGE_PRESETS[0].key);
    setImageUrl(item.imageUrl || '');
    setPriorBookingRequired(Boolean(item.priorBookingRequired));
    setHighlight(Boolean(item.highlight));
    setFormOpen(true);
    setFeedback('');
    setErrorMsg('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');
    setFeedback('');

    const payload: TherapyInput = {
      imageKey,
      imageUrl: imageUrl.trim(),
      name: { en: nameEn.trim(), ta: nameTa.trim() || nameEn.trim() },
      badge: badgeEn.trim()
        ? { en: badgeEn.trim(), ta: badgeTa.trim() || badgeEn.trim() }
        : { en: '', ta: '' },
      shortDesc: {
        en: shortDescEn.trim(),
        ta: shortDescTa.trim() || shortDescEn.trim(),
      },
      whatIsIt: {
        en: whatIsItEn.trim() || shortDescEn.trim(),
        ta: whatIsItTa.trim() || shortDescTa.trim() || whatIsItEn.trim() || shortDescEn.trim(),
      },
      benefits: parseLinesToBiText(benefitsText),
      suitableFor: parseLinesToBiText(suitableForText),
      helpsWith: parseTagsToBiText(helpsWithText),
      priorBookingRequired,
      highlight,
    };

    try {
      if (editingId) {
        const res = await updateTherapy(editingId, payload, authHeaders);
        setFeedback(
          res.savedTo === 'database'
            ? 'Therapy updated in MongoDB Atlas and live on the website.'
            : 'Therapy updated in local browser storage and live on this browser.'
        );
      } else {
        const res = await addTherapy(payload, authHeaders);
        setFeedback(
          res.savedTo === 'database'
            ? `"${res.therapy.name.en}" saved to MongoDB Atlas and added to the live site.`
            : `"${res.therapy.name.en}" saved locally and added to the live site on this browser.`
        );
      }
      resetForm();
      setFormOpen(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save therapy.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: ManagedTherapy) => {
    setErrorMsg('');
    setFeedback('');
    try {
      const res = await deleteTherapy(item.id, authHeaders);
      setFeedback(
        res.savedTo === 'database'
          ? `Removed "${item.name.en}" from MongoDB Atlas.`
          : `Removed "${item.name.en}" from local storage.`
      );
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to delete therapy.');
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-forest-950 sm:text-3xl">
            Manage Therapies ({therapies.length})
          </h1>
          <p className="mt-1 text-sm text-forest-900/70">
            Add new therapies or edit existing modalities — changes immediately appear on the
            public Therapies page and Appointment booking dropdown.
          </p>
        </div>

        <button
          type="button"
          onClick={() => (formOpen ? setFormOpen(false) : openCreateForm())}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-forest-900 px-5 py-2.5 text-sm font-bold text-gold-400 shadow-sm hover:bg-forest-800"
        >
          {formOpen ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          <span>{formOpen ? 'Close Form' : 'Add New Therapy'}</span>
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

      {/* Add / Edit Form */}
      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-3xl border border-gold-500/35 bg-white p-6 shadow-sm sm:p-8"
        >
          <h2 className="font-display text-xl font-bold text-forest-950">
            {editingId ? 'Edit Therapy' : 'Add a New Therapy'}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                Therapy Name (English) *
              </label>
              <input
                type="text"
                required
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                placeholder="e.g. Dry Needling Therapy"
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                Therapy Name (Tamil - optional)
              </label>
              <input
                type="text"
                value={nameTa}
                onChange={(e) => setNameTa(e.target.value)}
                placeholder="e.g. டிரை நீட்லிங் தெரபி"
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                Badge Label (English - optional)
              </label>
              <input
                type="text"
                value={badgeEn}
                onChange={(e) => setBadgeEn(e.target.value)}
                placeholder="e.g. Natural & Safe Therapy"
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                Badge Label (Tamil - optional)
              </label>
              <input
                type="text"
                value={badgeTa}
                onChange={(e) => setBadgeTa(e.target.value)}
                placeholder="e.g. இயற்கை சிகிச்சை"
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                Short Summary (English) *
              </label>
              <textarea
                rows={2}
                required
                value={shortDescEn}
                onChange={(e) => setShortDescEn(e.target.value)}
                placeholder="Brief 1-2 line overview for homepage cards"
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                Short Summary (Tamil - optional)
              </label>
              <textarea
                rows={2}
                value={shortDescTa}
                onChange={(e) => setShortDescTa(e.target.value)}
                placeholder="தமிழில் சுருக்கமான விளக்கம்"
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                Full Description ("What Is It" - English)
              </label>
              <textarea
                rows={3}
                value={whatIsItEn}
                onChange={(e) => setWhatIsItEn(e.target.value)}
                placeholder="Detailed description shown on the Therapies page"
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                Full Description (Tamil - optional)
              </label>
              <textarea
                rows={3}
                value={whatIsItTa}
                onChange={(e) => setWhatIsItTa(e.target.value)}
                placeholder="தமிழில் முழு விளக்கம்"
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                Key Benefits (one per line)
              </label>
              <textarea
                rows={3}
                value={benefitsText}
                onChange={(e) => setBenefitsText(e.target.value)}
                placeholder={'Relieves muscle tension\nImproves circulation\nBoosts energy'}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                Who Can Take It (one per line)
              </label>
              <textarea
                rows={3}
                value={suitableForText}
                onChange={(e) => setSuitableForText(e.target.value)}
                placeholder={'Chronic back pain patients\nWorking professionals'}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                Helps With Tags (comma-separated)
              </label>
              <input
                type="text"
                value={helpsWithText}
                onChange={(e) => setHelpsWithText(e.target.value)}
                placeholder="Back Pain, Neck Pain, Stress"
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                Studio Photo Preset
              </label>
              <select
                value={imageKey}
                onChange={(e) => setImageKey(e.target.value)}
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              >
                {THERAPY_IMAGE_PRESETS.map((preset) => (
                  <option key={preset.key} value={preset.key}>
                    {preset.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-forest-900">
                Or Custom Image URL (optional)
              </label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-1">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-forest-900">
              <input
                type="checkbox"
                checked={priorBookingRequired}
                onChange={(e) => setPriorBookingRequired(e.target.checked)}
                className="h-4 w-4 rounded accent-forest-900"
              />
              <span>Prior Appointment Required</span>
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-forest-900">
              <input
                type="checkbox"
                checked={highlight}
                onChange={(e) => setHighlight(e.target.checked)}
                className="h-4 w-4 rounded accent-forest-900"
              />
              <span>Highlight Card on Homepage</span>
            </label>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="cursor-pointer rounded-full bg-forest-900 px-6 py-2.5 text-sm font-bold text-gold-400 hover:bg-forest-800 disabled:opacity-60"
            >
              {saving
                ? 'Saving...'
                : editingId
                  ? 'Save Changes'
                  : 'Create Therapy'}
            </button>
            <button
              type="button"
              onClick={() => {
                resetForm();
                setFormOpen(false);
              }}
              className="cursor-pointer rounded-full border border-forest-900/15 px-5 py-2.5 text-sm font-semibold text-forest-900 hover:bg-forest-50"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Existing Therapies Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {therapies.map((item) => (
          <div
            key={item.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-forest-900/10 bg-white shadow-2xs"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-forest-900/10">
              <img
                src={item.image}
                alt={item.name.en}
                className="h-full w-full object-cover"
              />
              {item.badge?.en && (
                <span className="absolute top-2.5 left-2.5 rounded-full bg-forest-950/85 px-2.5 py-0.5 text-[11px] font-semibold text-gold-400">
                  {item.badge.en}
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <h3 className="font-display text-lg font-bold text-forest-950">
                  {item.name.en}
                </h3>
                {item.name.ta !== item.name.en && (
                  <p className="text-xs text-forest-700">{item.name.ta}</p>
                )}
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-forest-900/75">
                  {item.shortDesc.en}
                </p>
                {item.priorBookingRequired && (
                  <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-gold-600">
                    <Clock className="h-3 w-3" />
                    Prior Booking Required
                  </p>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-forest-900/10 pt-3">
                <button
                  type="button"
                  onClick={() => openEditForm(item)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-forest-800 hover:text-gold-600"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleDelete(item)}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-800"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
