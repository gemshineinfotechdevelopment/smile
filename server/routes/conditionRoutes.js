import { Router } from 'express';
import { ensureDbConnected } from '../middleware/ensureDb.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import Condition from '../models/Condition.js';

const router = Router();

router.use(ensureDbConnected);

router.get('/', async (_req, res) => {
  try {
    const conditions = await Condition.find().sort({ order: 1, createdAt: 1 });
    return res.json({ conditions, source: 'database' });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch conditions.' });
  }
});

router.post('/', requireAdmin, async (req, res) => {
  try {
    const { name, category, recommendedTherapies, order } = req.body;
    if (!name?.en || !category) {
      return res.status(400).json({
        message: 'English condition name and category are required.',
      });
    }

    let nextOrder = typeof order === 'number' && !Number.isNaN(order) ? order : null;
    if (nextOrder === null) {
      const last = await Condition.findOne().sort({ order: -1 }).lean();
      nextOrder = last ? (last.order || 0) + 1 : 1;
    }

    const condition = await Condition.create({
      order: nextOrder,
      name: {
        en: name.en,
        ta: name.ta || name.en,
      },
      category,
      recommendedTherapies: Array.isArray(recommendedTherapies) ? recommendedTherapies : [],
    });

    return res.status(201).json({ condition });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to create condition.' });
  }
});

router.patch('/:id', requireAdmin, async (req, res) => {
  try {
    const condition = await Condition.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { returnDocument: 'after', runValidators: true }
    );
    if (!condition) {
      return res.status(404).json({ message: 'Condition not found.' });
    }
    return res.json({ condition });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to update condition.' });
  }
});

router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await Condition.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Condition not found.' });
    }
    return res.json({ message: 'Condition deleted.', id: req.params.id });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to delete condition.' });
  }
});

export default router;
