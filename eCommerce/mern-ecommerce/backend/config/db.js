import mongoose from 'mongoose';

// mongoose.connect returns a promise, so this whole function is async.
// We connect once when the server boots, and mongoose handles pooling
// connections internally for every query after that — you don't need
// to "get a connection" per-request like you would with raw MongoClient.
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    // Exit the process if we can't reach the DB — no point running
    // an API that can't talk to its data store.
    process.exit(1);
  }
};

export default connectDB;
