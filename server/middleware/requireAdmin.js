import mongoose from 'mongoose';
import Admin from '../models/Admin.js';

/**
 * Verifies x-admin-username / x-admin-password headers (or body on login)
 * strictly against the hashed Admin records stored in MongoDB.
 */
export async function requireAdmin(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      message: 'Database is not connected. Please try again later.',
    });
  }

  const providedUser = req.headers['x-admin-username'] || req.body?.username;
  const providedPass = req.headers['x-admin-password'] || req.body?.password;

  if (!providedUser || !providedPass) {
    return res.status(401).json({
      message: 'Invalid username or password.',
    });
  }

  try {
    const normalizedUser = String(providedUser).trim().toLowerCase();
    const admin = await Admin.findOne({ username: normalizedUser });
    if (!admin) {
      return res.status(401).json({
        message: 'Invalid username or password.',
      });
    }

    const isMatch = await admin.verifyPassword(String(providedPass));
    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid username or password.',
      });
    }

    req.admin = { id: admin._id, username: admin.username, role: admin.role };
    return next();
  } catch (error) {
    return res.status(500).json({
      message: error.message || 'Failed to verify admin credentials.',
    });
  }
}
