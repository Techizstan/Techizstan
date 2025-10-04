// seed.js (example)
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Clear old data
    await User.deleteMany();

    // Insert sample user
    const users = await User.insertMany([
      {
        name: "Admin User",
        email: "admin@example.com",   // ✅ REQUIRED
        password: "123456",           // hashed in real apps
        role: "admin",
      },
    ]);

    console.log("✅ Data seeded:", users);
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding data:", error);
    process.exit(1);
  }
};

seedData();
