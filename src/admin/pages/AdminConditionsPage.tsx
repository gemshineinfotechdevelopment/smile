import { useMemo, useState, type FormEvent } from 'react';
import { CheckCircle2, Edit3, Plus, Search, Trash2, X } from 'lucide-react';
import {
  useSiteData,
  type ManagedCondition,
} from '../../context/SiteDataContext';
import {
  CONDITION_CATEGORIES,
  type ConditionCategory,
} from '../../data/conditionsData';
import { useAdmin } from '../AdminContext';

const CATEGORY_OPTIONS = CONDITION_CATEGORIES.filter(
  (c): c is { id: ConditionCategory; label: { en: string; ta: string } } => c.id !== 'all'
);

export default function AdminConditionsPage() {
  const { authHeaders } = useAdmin();
  const { conditions, therapies, addCondition, updateCondition, deleteCondition } =
    useSiteData();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<ConditionCategory | 'all'>('all');
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [order, setOrder] = useState<string>('');
  const [nameEn, setNameEn] = useState('');
  const [nameTa, setNameTa] = useState('');
  const [category, setCategory] = useState<ConditionCategory>('spine');
  const [recommendedTherapies, setRecommendedTherapies] = useState<string[]>([]);

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return conditions.filter((c) => {
      const matchCat = catFilter === 'all' || c.category === catFilter;
      const matchText =
        !q ||
        c.name.en.toLowerCase().includes(q) ||
        c.name.ta.toLowerCase().includes(q) ||
        String(c.order) === q;
      return matchCat && matchText;
    });
  }, [conditions, search, catFilter]);

  const openCreate = () => {
    setEditingId(null);
    setOrder(String(conditions.length + 1));
    setNameEn('');
    setNameTa('');
    setCategory('spine');
    setRecommendedTherapies([]);
    setFeedback('');
    setErrorMsg('');
    setFormOpen(true);
  };

  const openEdit = (item: ManagedCondition) => {
    setEditingId(item.id);
    setOrder(String(item.order));
    setNameEn(item.name.en);
    setNameTa(item.name.ta);
    setCategory(item.category);
    setRecommendedTherapies(item.recommendedTherapies);
    setFeedback('');
    setErrorMsg('');
    setFormOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTherapy = (therapyId: string) => {
    setRecommendedTherapies((prev) =>
      prev.includes(therapyId)
        ? prev.filter((id) => id !== therapyId)
        : [...prev, therapyId]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback('');
    setErrorMsg('');

    const payload = {
      order: order ? Number(order) : undefined,
      name: { en: nameEn.trim(), ta: nameTa.trim() || nameEn.trim() },
      category,
      recommendedTherapies,
    };

    try {
      if (editingId) {
        await updateCondition(editingId, payload, authHeaders);
        setFeedback('Condition updated in MongoDB Atlas.');
      } else {
        await addCondition(payload, authHeaders);
        setFeedback('New condition added to MongoDB Atlas.');
      }
      setFormOpen(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to save condition.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: ManagedCondition) => {
    if (!window.confirm(`Delete "${item.name.en}"?`)) return;
    setFeedback('');
    setErrorMsg('');
    try {
      await deleteCondition(item.id, authHeaders);
      setFeedback(`Deleted "${item.name.en}" from MongoDB Atlas.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to delete condition.');
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-forest-950 sm:text-3xl">
            Manage Conditions ({conditions.length})
          </h1>
          <p className="mt-1 text-sm text-forest-900/70">
            Add, edit, or delete pain & health conditions shown on the public Conditions page.
          </p>
        </div>

        <button
          type="button"
          onClick={() => (formOpen ? setFormOpen(false) : openCreate())}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-forest-900 px-5 py-2.5 text-sm font-bold text-gold-400 shadow-sm hover:bg-forest-800"
        >
          {formOpen ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          <span>{formOpen ? 'Close Form' : 'Add Condition'}</span>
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
            {editingId ? 'Edit Condition' : 'Add New Condition'}
          </h2>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-forest-900">
                Condition Name (English) *
              </label>
              <input
                type="text"
                required
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                placeholder="e.g. Back Pain"
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-forest-900">
                Condition Name (Tamil) *
              </label>
              <input
                type="text"
                required
                value={nameTa}
                onChange={(e) => setNameTa(e.target.value)}
                placeholder="எ.கா. முதுகு வலி"
                className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2">
                <label className="mb-1 block text-xs font-semibold text-forest-900">
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ConditionCategory)}
                  className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-3 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
                >
                  {CATEGORY_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label.en}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-forest-900">
                  Order #
                </label>
                <input
                  type="number"
                  min={1}
                  value={order}
                  onChange={(e) => setOrder(e.target.value)}
                  className="w-full rounded-xl border border-forest-900/15 bg-cream-50/40 px-2.5 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold text-forest-900">
              Recommended Therapies
            </p>
            <div className="flex flex-wrap gap-2">
              {therapies.map((t) => {
                const checked = recommendedTherapies.includes(t.id);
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
              {saving ? 'Saving...' : editingId ? 'Update Condition' : 'Save Condition'}
            </button>
          </div>
        </form>
      )}

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-forest-900/45" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search condition..."
            className="w-full rounded-xl border border-forest-900/15 bg-white py-2 pr-3 pl-9 text-sm focus:border-gold-500 focus:outline-none"
          />
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {CONDITION_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCatFilter(cat.id)}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                catFilter === cat.id
                  ? 'bg-forest-900 text-gold-400'
                  : 'border border-forest-900/15 bg-white text-forest-900 hover:bg-forest-50'
              }`}
            >
              {cat.label.en}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-forest-900/10 bg-white p-4 shadow-2xs"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest-900 text-[11px] font-bold text-gold-400">
                  {item.order}
                </span>
                <span className="rounded-full bg-cream-100 px-2 py-0.5 text-[10px] font-semibold text-forest-800">
                  {CATEGORY_OPTIONS.find((c) => c.id === item.category)?.label.en}
                </span>
              </div>
              <h3 className="mt-2.5 font-display text-base font-bold text-forest-950">
                {item.name.en}
              </h3>
              <p className="text-xs text-forest-900/65">{item.name.ta}</p>
              <div className="mt-2 flex flex-wrap gap-1">
                {item.recommendedTherapies.map((tid) => (
                  <span
                    key={tid}
                    className="rounded-md bg-forest-50 px-2 py-0.5 text-[10px] font-medium text-forest-800"
                  >
                    {tid}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-end gap-2 border-t border-forest-900/10 pt-3">
              <button
                type="button"
                onClick={() => openEdit(item)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-forest-800 hover:bg-forest-50"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(item)}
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
