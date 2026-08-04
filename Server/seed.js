// One-time seed script: creates a default Recruiter (admin) and a default Student.
// Run this from Render's Shell tab (or locally) with: node seed.js
// Safe to re-run — it skips accounts that already exist.

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { User } from "./models/user.model.js";

dotenv.config();

const accounts = [
    {
        fullname: "Admin Recruiter",
        email: "admin@jobportal.com",
        phoneNumber: 9999999999,
        password: "Admin@123",
        role: "recruiter",
    },
    {
        fullname: "Test Student",
        email: "student@jobportal.com",
        phoneNumber: 8888888888,
        password: "Student@123",
        role: "student",
    },
];

const run = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB Connected...");

        for (const acc of accounts) {
            const existing = await User.findOne({ email: acc.email });
            if (existing) {
                console.log(`Skipped (already exists): ${acc.email}`);
                continue;
            }

            const hashedPassword = await bcrypt.hash(acc.password, 10);
            await User.create({
                fullname: acc.fullname,
                email: acc.email,
                phoneNumber: acc.phoneNumber,
                password: hashedPassword,
                role: acc.role,
            });
            console.log(`Created ${acc.role}: ${acc.email} / ${acc.password}`);
        }

        console.log("Seeding complete.");
    } catch (err) {
        console.error("Seeding failed:", err.message);
    } finally {
        await mongoose.disconnect();
        process.exit(0);
    }
};

run();
