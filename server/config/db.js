import mongoose from 'mongoose';

/**
 * Connect strictly to MongoDB using MONGODB_URI from server/.env.
 */
export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.error('Missing MONGODB_URI in server/.env. Cannot start server without database.');
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB Atlas connected: ${conn.connection.host} (db: ${conn.connection.name})`);
    return true;
  } catch (error) {
    console.error('MongoDB Atlas connection error:', error.message);
    process.exit(1);
  }
}
