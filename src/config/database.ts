import mongoose from "mongoose";

export const connectDatabase = async (): Promise<void> => {
  const databaseUrl = process.env.MONGODB_URI;

  if (!databaseUrl) {
    throw new Error("MONGODB_URI is not defined");
  }

  await mongoose.connect(databaseUrl);

  console.log("MongoDB connected successfully");
};
