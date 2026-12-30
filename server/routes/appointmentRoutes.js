import { Router } from 'express';
import { ensureDbConnected } from '../middleware/ensureDb.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import Appointment from '../models/Appointment.js';

const router = Router();

router.use(ensureDbConnected);

router.post('/', async (req, res) => {
  try {
    const { name, phone, therapy, condition, preferredDate, preferredTime, notes } = req.body;

    if (!name || !phone || !therapy || !preferredDate || !preferredTime) {
      return res.status(400).json({
        message: 'Name, phone, therapy, preferredDate, and preferredTime are required.',
      });
    }

    const appointment = await Appointment.create({
      name,
      phone,
      therapy,
      condition,
      preferredDate,
      preferredTime,
      notes,
    });

    return res.status(201).json({
      message: 'Appointment request created successfully.',
      appointment,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || 'Failed to save appointment.',
    });
  }
});

router.get('/', requireAdmin, async (req, res) => {
  try {
    const filter = req.query.status ? { status: req.query.status } : {};
    const appointments = await Appointment.find(filter).sort({ createdAt: -1 });
    return res.json({ appointments });
  } catch (error) {
    return res.status(500).json({
      message: error.message || 'Failed to fetch appointments.',
    });
  }
});

router.patch('/:id', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status },
      { returnDocument: 'after', runValidators: true }
    );

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found.' });
    }

    return res.json({ appointment });
  } catch (error) {
    return res.status(500).json({
      message: error.message || 'Failed to update appointment.',
    });
  }
});

router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await Appointment.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Appointment not found.' });
    }
    return res.json({ message: 'Appointment deleted.' });
  } catch (error) {
    return res.status(500).json({
      message: error.message || 'Failed to delete appointment.',
    });
  }
});

export default router;
