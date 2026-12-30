import { Router } from 'express';
import { ensureDbConnected } from '../middleware/ensureDb.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import Setting from '../models/Setting.js';

const router = Router();

router.use(ensureDbConnected);

router.get('/', async (_req, res) => {
  try {
    const settings = await Setting.findOne({ key: 'clinic' });
    if (!settings) {
      return res.status(404).json({ message: 'Clinic settings not found in database.' });
    }
    return res.json({ settings, source: 'database' });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch settings.' });
  }
});

router.put('/', requireAdmin, async (req, res) => {
  try {
    const settings = await Setting.findOneAndUpdate(
      { key: 'clinic' },
      { $set: { ...req.body, key: 'clinic' } },
      { returnDocument: 'after', upsert: true, runValidators: true }
    );
    return res.json({ settings });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to update settings.' });
  }
});

export default router;
