import mongoose from 'mongoose';

/**
 * Connect to MongoDB Atlas using MONGODB_URI from server/.env.
 * Skips connecting if the URI is unset or still uses the example placeholders.
 */
export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri || uri.includes('<username>') || uri.includes('<cluster>')) {
    console.warn(
      'MongoDB Atlas URI is not configured in server/.env. Skipping database connection.'
    );
    return false;
  }

  try {
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Atlas connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error('MongoDB Atlas connection error:', error.message);
    process.exit(1);
  }
}
