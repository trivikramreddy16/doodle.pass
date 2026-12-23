import mongoose from "mongoose";

async function connectDB() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB URL is missing in environment variables");
  }
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to MongoDB Atlas");
}

export default connectDB;
