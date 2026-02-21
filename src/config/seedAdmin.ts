import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs"; // ✅ import bcrypt
import { User } from "../models/user.model";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("DB connection failed", error);
    process.exit(1);
  }
};

const seedAdmin = async () => {
  try {
    await connectDB();

    // Check if admin already exists
    const adminExists = await User.findOne({ email: "admin@example.com" });
    if (adminExists) {
      console.log("Admin user already exists");
      process.exit(0);
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("admin123", salt);

    // Create new admin with hashed password
    const admin = new User({
      name: "Admin",
      email: "admin@example.com",
      password: hashedPassword, // ✅ hashed password
      role: "admin",
      isVerified: true
    });

    await admin.save();
    console.log("Admin user created successfully");
    process.exit(0);

  } catch (error) {
    console.error("Error creating admin", error);
    process.exit(1);
  }
};

seedAdmin();