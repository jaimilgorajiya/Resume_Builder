import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
      maxPoolSize: 10,  // ✅ Connection pooling for better performance
      minPoolSize: 2,
      socketTimeoutMS: 45000,
      family: 4  // ✅ Use IPv4, skip trying IPv6
    });
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    process.exit(1); // Force restart so Render can retry
  }
};
