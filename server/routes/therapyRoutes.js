import { Router } from 'express';
import mongoose from 'mongoose';
import { DEFAULT_THERAPIES } from '../data/defaultTherapies.js';
import { ensureDbConnected } from '../middleware/ensureDb.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import Therapy from '../models/Therapy.js';

const router = Router();

function toSlug(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

router.get('/', async (_req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.json({ therapies: DEFAULT_THERAPIES, source: 'defaults' });
  }

  try {
    let therapies = await Therapy.find().sort({ createdAt: 1 });
    if (therapies.length === 0) {
      therapies = await Therapy.insertMany(DEFAULT_THERAPIES);
    }
    return res.json({ therapies, source: 'database' });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch therapies.' });
  }
});

router.post('/', requireAdmin, ensureDbConnected, async (req, res) => {
  try {
    const body = req.body;
    if (!body?.name?.en || !body?.shortDesc?.en) {
      return res.status(400).json({
        message: 'English therapy name and short description are required.',
      });
    }

    const baseSlug = toSlug(body.slug || body.name.en) || `therapy-${Date.now()}`;
    const existing = await Therapy.findOne({ slug: baseSlug });
    const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const therapy = await Therapy.create({
      slug,
      imageKey: body.imageKey || 'chiropractic',
      imageUrl: body.imageUrl || '',
      name: {
        en: body.name.en,
        ta: body.name.ta || body.name.en,
      },
      badge: {
        en: body.badge?.en || '',
        ta: body.badge?.ta || body.badge?.en || '',
      },
      shortDesc: {
        en: body.shortDesc.en,
        ta: body.shortDesc.ta || body.shortDesc.en,
      },
      whatIsIt: {
        en: body.whatIsIt?.en || body.shortDesc.en,
        ta: body.whatIsIt?.ta || body.shortDesc?.ta || body.whatIsIt?.en || body.shortDesc.en,
      },
      benefits: Array.isArray(body.benefits) ? body.benefits : [],
      suitableFor: Array.isArray(body.suitableFor) ? body.suitableFor : [],
      helpsWith: Array.isArray(body.helpsWith) ? body.helpsWith : [],
      priorBookingRequired: Boolean(body.priorBookingRequired),
      highlight: Boolean(body.highlight),
    });

    return res.status(201).json({ therapy });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to create therapy.' });
  }
});

router.patch('/:slug', requireAdmin, ensureDbConnected, async (req, res) => {
  try {
    const therapy = await Therapy.findOneAndUpdate(
      { slug: req.params.slug },
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!therapy) {
      return res.status(404).json({ message: 'Therapy not found.' });
    }
    return res.json({ therapy });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to update therapy.' });
  }
});

router.delete('/:slug', requireAdmin, ensureDbConnected, async (req, res) => {
  try {
    const deleted = await Therapy.findOneAndDelete({ slug: req.params.slug });
    if (!deleted) {
      return res.status(404).json({ message: 'Therapy not found.' });
    }
    return res.json({ message: 'Therapy deleted.', slug: req.params.slug });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to delete therapy.' });
  }
});

export default router;
