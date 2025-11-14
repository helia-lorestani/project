import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;
let isConnected = false;

if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is not defined in .env.local.");
}

export async function connectDB() {
  if (isConnected) {
    console.log("Using existing MongoDB connection.");
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI);
    isConnected = true;
    console.log("Successfully connected to MongoDB.");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    isConnected = false;
    throw error;
  }
}
export default connectDB;
