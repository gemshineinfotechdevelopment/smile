import { Router } from 'express';
import { ensureDbConnected } from '../middleware/ensureDb.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import Program from '../models/Program.js';

const router = Router();

router.use(ensureDbConnected);

function toSlug(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

router.get('/', async (_req, res) => {
  try {
    const programs = await Program.find().sort({ createdAt: 1 });
    return res.json({ programs, source: 'database' });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch programs.' });
  }
});

router.post('/', requireAdmin, async (req, res) => {
  try {
    const body = req.body;
    if (!body?.title?.en || !body?.subtitle?.en || !body?.recommendedFor?.en) {
      return res.status(400).json({
        message: 'Program title, subtitle, and recommended audience (English) are required.',
      });
    }

    const baseSlug = toSlug(body.slug || body.title.en) || `program-${Date.now()}`;
    const existing = await Program.findOne({ slug: baseSlug });
    const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const program = await Program.create({
      slug,
      title: {
        en: body.title.en,
        ta: body.title.ta || body.title.en,
      },
      subtitle: {
        en: body.subtitle.en,
        ta: body.subtitle.ta || body.subtitle.en,
      },
      focusAreas: Array.isArray(body.focusAreas) ? body.focusAreas : [],
      includedTherapies: Array.isArray(body.includedTherapies) ? body.includedTherapies : [],
      recommendedFor: {
        en: body.recommendedFor.en,
        ta: body.recommendedFor.ta || body.recommendedFor.en,
      },
    });

    return res.status(201).json({ program });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to create program.' });
  }
});

router.patch('/:slug', requireAdmin, async (req, res) => {
  try {
    const program = await Program.findOneAndUpdate(
      { slug: req.params.slug },
      { $set: req.body },
      { returnDocument: 'after', runValidators: true }
    );
    if (!program) {
      return res.status(404).json({ message: 'Program not found.' });
    }
    return res.json({ program });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to update program.' });
  }
});

router.delete('/:slug', requireAdmin, async (req, res) => {
  try {
    const deleted = await Program.findOneAndDelete({ slug: req.params.slug });
    if (!deleted) {
      return res.status(404).json({ message: 'Program not found.' });
    }
    return res.json({ message: 'Program deleted.', slug: req.params.slug });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to delete program.' });
  }
});

export default router;
