import { Router } from 'express';
import mongoose from 'mongoose';
import { requireAdmin } from '../middleware/requireAdmin.js';
import Appointment from '../models/Appointment.js';
import Inquiry from '../models/Inquiry.js';
import Therapy from '../models/Therapy.js';

const router = Router();

router.post('/verify', requireAdmin, (_req, res) => {
  res.json({
    ok: true,
    dbConnected: mongoose.connection.readyState === 1,
  });
});

router.get('/overview', requireAdmin, async (_req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;
  if (!dbConnected) {
    return res.json({
      dbConnected: false,
      stats: {
        totalAppointments: 0,
        pendingAppointments: 0,
        totalInquiries: 0,
        totalTherapies: 7,
      },
      appointments: [],
      inquiries: [],
    });
  }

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
