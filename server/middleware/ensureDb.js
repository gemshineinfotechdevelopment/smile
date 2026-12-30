import mongoose from 'mongoose';

let reconnectPromise = null;

function waitForConnection(timeoutMs = 5000) {
  return new Promise((resolve) => {
    if (mongoose.connection.readyState === 1) {
      resolve(true);
      return;
    }

    const timer = setTimeout(() => {
      cleanup();
      resolve(false);
    }, timeoutMs);

    const onConnected = () => {
      cleanup();
      resolve(true);
    };

    const onError = () => {
      cleanup();
      resolve(false);
    };

    const cleanup = () => {
      clearTimeout(timer);
      mongoose.connection.off('connected', onConnected);
      mongoose.connection.off('error', onError);
    };

    mongoose.connection.once('connected', onConnected);
    mongoose.connection.once('error', onError);
  });
}

/**
 * Middleware that ensures MongoDB Atlas is connected before handling DB routes.
 * Waits briefly during transient reconnects and attempts a single reconnect if disconnected.
 */
export async function ensureDbConnected(_req, res, next) {
  if (mongoose.connection.readyState === 1) {
    return next();
  }

  // If Mongoose is currently connecting/reconnecting, wait briefly before returning 503.
  if (mongoose.connection.readyState === 2) {
    const ok = await waitForConnection(5000);
    if (ok) return next();
  }

  // If fully disconnected, try one safe reconnect using MONGODB_URI from server/.env.
  if (mongoose.connection.readyState === 0 && process.env.MONGODB_URI) {
    try {
      if (!reconnectPromise) {
        reconnectPromise = mongoose
          .connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
          .finally(() => {
            reconnectPromise = null;
          });
      }
      await reconnectPromise;
      if (mongoose.connection.readyState === 1) return next();
    } catch {
      // Fall through to 503 response below
    }
  }

  return res.status(503).json({
    message: 'Database is not connected. Please try again later.',
  });
}
