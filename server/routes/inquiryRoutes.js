import { Router } from 'express';
import { ensureDbConnected } from '../middleware/ensureDb.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import Inquiry from '../models/Inquiry.js';

const router = Router();

router.use(ensureDbConnected);

router.post('/', async (req, res) => {
  try {
    const { name, phone, subject, message } = req.body;

    if (!name || !phone || !message) {
      return res.status(400).json({
        message: 'Name, phone, and message are required.',
      });
    }

    const inquiry = await Inquiry.create({ name, phone, subject, message });

    return res.status(201).json({
      message: 'Inquiry submitted successfully.',
      inquiry,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || 'Failed to save inquiry.',
    });
  }
});

router.get('/', requireAdmin, async (_req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    return res.json({ inquiries });
  } catch (error) {
    return res.status(500).json({
      message: error.message || 'Failed to fetch inquiries.',
    });
  }
});

router.patch('/:id', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { returnDocument: 'after', runValidators: true }
    );
    if (!inquiry) {
      return res.status(404).json({ message: 'Inquiry not found.' });
    }
    return res.json({ inquiry });
  } catch (error) {
    return res.status(500).json({
      message: error.message || 'Failed to update inquiry.',
    });
  }
});

export default router;
