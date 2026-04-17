import mongoose from "mongoose";

const mongodbUrl = process.env.MONGODB_URL;

if (!mongodbUrl) {
  throw new Error("MONGODB_URL is not set");
}

// Cache the connection across hot reloads in dev.
// In prod, each server instance has its own global state.
const cached =
  (global as any).mongoose ||
  ((global as any).mongoose = { conn: null, promise: null });

const connectDb = async () => {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(mongodbUrl).then((m) => {
      cached.conn = m.connection;
      return cached.conn;
    });
  }

  try {
    return await cached.promise;
  } catch (error) {
    cached.promise = null;
    cached.conn = null;
    // Re-throw so routes don't continue with an uninitialized connection.
    throw error;
  }
};

export default connectDb;