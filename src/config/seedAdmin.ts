import bcrypt from "bcrypt";
import { User } from "../models/user.model";

export const seedAdmin = async () => {
  const adminExists = await User.findOne({ role: "admin" });

  if (!adminExists) {
    const hashedPassword = await bcrypt.hash("admin123", 10);

    await User.create({
      name: "Superadmin",
      email: "admin@example.com",
      password: hashedPassword,
      role: "admin",
      isVerified: true
    });

    console.log("Admin created successfully");
  }
};