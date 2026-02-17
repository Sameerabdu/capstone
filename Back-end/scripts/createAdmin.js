import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../src/models/user.js";  

dotenv.config();

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    const hashed = await bcrypt.hash("admin123", 10);

    await User.create({
      email: "admin@xyz.com",
      passwordHash: hashed,   // IMPORTANT: your model uses passwordHash
      role: "ADMIN",
      status: "ACTIVE"
    });

    console.log("Admin user created");
    process.exit(0);
  } catch (error) {
    console.log("Error:", error.message);
    process.exit(1);
  }
})();
