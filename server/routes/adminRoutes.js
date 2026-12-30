import { Router } from 'express';
import { ensureDbConnected } from '../middleware/ensureDb.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import Inquiry from '../models/Inquiry.js';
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
    const [totalInquiries, newInquiries, totalTherapies, inquiries] = await Promise.all([
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: 'new' }),
      Therapy.countDocuments(),
      Inquiry.find().sort({ createdAt: -1 }).limit(25),
    ]);

    return res.json({
      dbConnected: true,
      stats: {
        totalInquiries,
        newInquiries,
        totalTherapies,
      },
      inquiries,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to load overview.' });
  }
});

export default router;
