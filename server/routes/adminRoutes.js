import { Router } from 'express';
import { ensureDbConnected } from '../middleware/ensureDb.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import Condition from '../models/Condition.js';
import Program from '../models/Program.js';
import Therapy from '../models/Therapy.js';

const router = Router();

router.use(ensureDbConnected);

router.post('/verify', requireAdmin, (req, res) => {
  res.json({
    ok: true,
    dbConnected: true,
    admin: req.admin,
  });
});

router.get('/overview', requireAdmin, async (_req, res) => {
  try {
    const [totalTherapies, totalConditions, totalPrograms] = await Promise.all([
      Therapy.countDocuments(),
      Condition.countDocuments(),
      Program.countDocuments(),
    ]);

    return res.json({
      dbConnected: true,
      stats: {
        totalTherapies,
        totalConditions,
        totalPrograms,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to load overview.' });
  }
});

export default router;
