import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongodbUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/realtime-interview-feedback'; // MongoDB connection string

    const connection = await mongoose.connect(mongodbUri); // Connect to MongoDB

    console.log(`MongoDB connected: ${connection.connection.host}`);
    return connection;
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};

export default connectDB;
