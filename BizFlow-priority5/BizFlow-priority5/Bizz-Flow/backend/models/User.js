import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      unique: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false, // never return password by default
    },
    phone: {
      type: String,
      trim: true,
      default: "",
      validate: {
        validator: (v) => !v || /^\+?[\d\s-]{7,15}$/.test(v),
        message: "Please enter a valid phone number",
      },
    },
    role: {
      type: String,
      enum: [
        "super_admin",
        "business_owner",
        "manager",
        "employee",
        "sales_executive",
        "customer",
      ],
      required: true,
    },
    business: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Business",
    },
    avatar: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
    lastLogin: {
      type: Date,
    },
    // Forced on accounts created for someone else (e.g. an employee login
    // created by the Business Owner) — cleared the first time the user
    // changes their own password.
    mustChangePassword: {
      type: Boolean,
      default: false,
    },
    // Forgot-password flow: a hashed, short-lived token + its expiry.
    // Never select these by default; only pulled in explicitly when needed.
    resetPasswordToken: {
      type: String,
      select: false,
    },
    resetPasswordExpires: {
      type: Date,
      select: false,
    },
    // Existing and provisioned accounts remain verified by default; self-service
    // accounts are explicitly created pending and require OTP verification.
    emailVerified: {
      type: Boolean,
      default: true,
    },
    verificationOtpHash: {
      type: String,
      select: false,
    },
    verificationOtpSalt: {
      type: String,
      select: false,
    },
    verificationOtpExpires: { type: Date, select: false },
    verificationOtpAttempts: { type: Number, default: 0, select: false },
    verificationOtpSentAt: { type: Date, select: false },
    verificationOtpChannel: { type: String, enum: ["email", "sms"], select: false },
    loginOtpHash: { type: String, select: false },
    loginOtpSalt: { type: String, select: false },
    loginOtpExpires: { type: Date, select: false },
    loginOtpAttempts: { type: Number, default: 0, select: false },
    loginOtpSentAt: { type: Date, select: false },
    // Explicit extra grants an Owner can give a staff member, e.g.
    // "payments.view" / "payments.record" for an Employee. Roles never get
    // these implicitly.
    extraPermissions: {
      type: [String],
      enum: ["payments.view", "payments.record"],
      default: [],
    },
    // Set when a password is RESET; tokens issued before this are rejected.
    passwordChangedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

// Hash password before saving, only if it was modified
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Instance method to compare a plaintext password against the stored hash
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
