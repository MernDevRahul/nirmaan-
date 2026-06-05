import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const AdminUserSchema = new mongoose.Schema(
  {
    // =========================
    // BASIC INFO
    // =========================
    name: {
      type: String,
      required: true,
      trim: true,
    },

    username: {
      type: String,
      unique: true,
      trim: true,
      lowercase: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false,
    },

    phone: {
      type: String,
      default: "",
    },

    // =========================
    // PROFILE
    // =========================
    avatar: {
      url: String,
      public_id: String,
    },

    bio: {
      type: String,
      maxlength: 500,
    },

    // =========================
    // ROLE & PERMISSIONS
    // =========================
    role: {
      type: String,
      enum: ["super-admin", "admin", "editor", "author"],
      default: "admin",
    },

    permissions: [
      {
        type: String,
      },
    ],

    // =========================
    // ACCOUNT STATUS
    // =========================
    isActive: {
      type: Boolean,
      default: true,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    // =========================
    // SECURITY
    // =========================
    lastLogin: {
      type: Date,
    },

    loginAttempts: {
      type: Number,
      default: 0,
    },

    lockUntil: {
      type: Date,
    },

    passwordChangedAt: {
      type: Date,
    },

    resetPasswordToken: String,

    resetPasswordExpire: Date,

    refreshToken: String,

    // =========================
    // SOCIAL LINKS
    // =========================
    socialLinks: {
      website: String,
      twitter: String,
      linkedin: String,
      github: String,
      instagram: String,
    },

    // =========================
    // ADMIN SETTINGS
    // =========================
    settings: {
      theme: {
        type: String,
        enum: ["light", "dark"],
        default: "light",
      },

      notifications: {
        type: Boolean,
        default: true,
      },
    },
  },
  {
    timestamps: true,
  }
);

// =========================
// HASH PASSWORD
// =========================
AdminUserSchema.pre(
  "save",
  async function () {
    // Only hash if password modified
    if (
      !this.isModified("password")
    ) {
      return;
    }

    this.password =
      await bcrypt.hash(
        this.password,
        10
      );
  }
);

// =========================
// COMPARE PASSWORD
// =========================
AdminUserSchema.methods.comparePassword =
  async function (enteredPassword) {
    return await bcrypt.compare(
      enteredPassword,
      this.password
    );
  };

// =========================
// EXPORT MODEL
// =========================
export default mongoose.models.AdminUser ||
  mongoose.model("AdminUser", AdminUserSchema);