import mongoose from "mongoose";

const connectDB = async (mongoURI) => {
  try {
    // prefer 127.0.0.1 for local connections (avoids IPv6 localhost issues)
    await mongoose.connect(mongoURI, {
      // mongoose v7 uses sensible defaults; extra options optional
    });
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
};

export default connectDB;
