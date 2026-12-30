import { Router } from 'express';
import { ensureDbConnected } from '../middleware/ensureDb.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import Appointment from '../models/Appointment.js';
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
    const [
      totalAppointments,
      pendingAppointments,
      totalInquiries,
      totalTherapies,
      appointments,
      inquiries,
    ] = await Promise.all([
      Appointment.countDocuments(),
      Appointment.countDocuments({ status: 'pending' }),
      Inquiry.countDocuments(),
      Therapy.countDocuments(),
      Appointment.find().sort({ createdAt: -1 }).limit(25),
      Inquiry.find().sort({ createdAt: -1 }).limit(25),
    ]);

    return res.json({
      dbConnected: true,
      stats: {
        totalAppointments,
        pendingAppointments,
        totalInquiries,
        totalTherapies,
      },
      appointments,
      inquiries,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to load overview.' });
  }
});

export default router;
