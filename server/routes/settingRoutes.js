import { Router } from 'express';
import mongoose from 'mongoose';
import { DEFAULT_CLINIC_SETTINGS } from '../data/defaultTherapies.js';
import { ensureDbConnected } from '../middleware/ensureDb.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import Setting from '../models/Setting.js';

const router = Router();

router.get('/', async (_req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.json({ settings: DEFAULT_CLINIC_SETTINGS, source: 'defaults' });
  }

  try {
    let settings = await Setting.findOne({ key: 'clinic' });
    if (!settings) {
      settings = await Setting.create(DEFAULT_CLINIC_SETTINGS);
    }
    return res.json({ settings, source: 'database' });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch settings.' });
  }
});

router.put('/', requireAdmin, ensureDbConnected, async (req, res) => {
  try {
    const settings = await Setting.findOneAndUpdate(
      { key: 'clinic' },
      { $set: { ...req.body, key: 'clinic' } },
      { new: true, upsert: true, runValidators: true }
    );
    return res.json({ settings });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to update settings.' });
  }
});

export default router;
