// src/scripts/seedSuperAdmin.js

import mongoose from "mongoose";
import dotenv from "dotenv";

import AdminUser from "../models/AdminUser.js";

dotenv.config({
  path: ".env.local",
});

const seedSuperAdmin = async () => {
  try {
    // =========================
    // CONNECT DATABASE
    // =========================
    await mongoose.connect(
      process.env.MONGODB_URI
    );

    console.log("MongoDB Connected");

    // =========================
    // CHECK EXISTING ADMIN
    // =========================
    const existingAdmin =
      await AdminUser.findOne({
        email: "superadmin@example.com",
      });

    if (existingAdmin) {
      console.log(
        "Super Admin already exists"
      );

      process.exit(0);
    }

    // =========================
    // CREATE SUPER ADMIN
    // =========================
    const superAdmin =
      await AdminUser.create({
        name: "Super Admin",

        username: "superadmin",

        email:
          "superadmin@example.com",

        password: "Admin@123",

        role: "super-admin",

        isVerified: true,

        isActive: true,

        permissions: [
          "manage_users",
          "manage_blogs",
          "manage_comments",
          "manage_categories",
          "manage_media",
          "manage_settings",
        ],

        bio: "Main system administrator",

        socialLinks: {
          website:
            "https://example.com",
        },
      });

    console.log(
      "Super Admin Created Successfully"
    );

    console.log({
      email: superAdmin.email,
      password: "Admin@123",
    });

    process.exit(0);
  } catch (error) {
    console.error(
      "Seed Error:",
      error.message
    );

    process.exit(1);
  }
};

seedSuperAdmin();