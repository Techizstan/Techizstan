import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import Admin from "./models/Admin.js";

dotenv.config();

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("📦 Connected to MongoDB");

    // Clear old admins
    await Admin.deleteMany();

    // Hash the password
    const hashedPassword = await bcrypt.hash(process.env.SEED_ADMIN_PASSWORD, 10);

    // Insert new admin
    const admin = await Admin.create({
      email: process.env.SEED_ADMIN_EMAIL,
      password: hashedPassword, // ✅ properly hashed
    });

    console.log("✅ Admin seeded successfully:", admin.email);
    mongoose.disconnect();
  } catch (err) {
    console.error("❌ Error seeding admin:", err);
    mongoose.disconnect();
  }
};

seedAdmin();
