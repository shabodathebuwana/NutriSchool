
import mongoose from 'mongoose';

// Reuse MongoDB connection between Vercel invocations
let cached = globalThis.nutriSchoolMongo;

if (!cached) {
  cached = globalThis.nutriSchoolMongo = {
    connection: null,
    promise: null,
  };
}

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is missing from environment variables.');
  }

  if (mongoose.connection.readyState === 0) {
    cached.promise = null;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGO_URI, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 10000,
    }).then(() => {
      console.log('MongoDB connected successfully!');
      return mongoose;
    }).catch((error) => {
      cached.promise = null;
      console.error('MongoDB connection failed:', error.message);
      throw error;
    });
  }

  await cached.promise;

  return mongoose;
};

export default connectDB;
