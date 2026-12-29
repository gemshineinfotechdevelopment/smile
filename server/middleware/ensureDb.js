import mongoose from 'mongoose';

/**
 * Middleware that ensures MongoDB Atlas is connected before handling DB routes.
 */
export function ensureDbConnected(_req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      message:
        'Database is not connected yet. Configure MONGODB_URI in server/.env or call 90879 08081.',
    });
  }
  return next();
}
