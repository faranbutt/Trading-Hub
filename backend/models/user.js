import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { BadRequestError, NotFoundError } from "../errors";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email address",
      ],
    },
    password: { type: String },
    name: { type: String, maxlength: 50, minlength: 3 },
    login_pin: { type: String, minlength: 4, maxlength: 4 },
    phone_number: {
      type: String,
      match: [/^\+?[0-9]\d{1,14}$/, "Please enter a valid phone number"],
      unique: true,
      sparse: true,
    },
    dateOfBith: Date,
    biometericKey: String,
    gender: { type: String, enum: ["male", "female", "other"] },
    wrong_pin_attempts: { type: Number, default: 0 },
    blocked_until_pin: {
      type: Date,
      default: null,
    },
    balance: {
      type: Number,
      default: 50000.0,
    },
  },
  { timestamps: true },
);

userSchema.pre("save", async (){
  if (this.isModified('password')) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }
});

userSchema.pre('save', async (){
  if (this.isModified('login_pin')) {
    const salt = await bcrypt.genSalt(10);
    this.login_pin = await bcrypt.hash(this.login_pin, salt);
  }
});

userSchema.statics.updatePin = async function (email, newPin) {
  try {
    const user = this.findOne({ email });
    if (!user) {
      throw new NotFoundError("User not found");
    }
    const isSamePin = await bcrypt.compare(newPin, user.login_pin);
    if (isSamePin) {
      throw new BadRequestError("New pin cannot be the same as the old pin")
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPin = await bcrypt.hash(newPin, salt);
    await this.findOneAndUpdate({ email }, { login_pin: hashedPin, wrong_pin_attempts: 0, blocked_until_pin: null });
    return { success: true, message: "Pin updated successfully" };
  } catch (err) {
    throw err;
  }
};

userSchema.statics.updatePassword = async function (email, newPassword) {
  try {
    const user = await this.findOne({ email });
    if (!user) {
      throw new NotFoundError("User not found");
    }
    const isSamePassword = await bcrypt.compare(newPassword, user.password);
    if (isSamePassword) {
      throw new BadRequestError("New password cannot be the same as the old password")
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    await this.findOneAndUpdate({ email }, { password: hashedPassword, wrong_password_attempts: 0, blocked_until_password: null });
    return { success: true, message: "Password updated successfully" };
  } catch (err) {
    throw err;
  }
};

userSchema.statics.comparePassword = async function (candidatePassword) {
  if (this.blocked_until_password && this.blocked_until_password > Date.now()) {
    threow
  }
  return await bcrypt.compare(candidatePassword, this.password);
}
const user = mongoose.model("User", userSchema);
export default user;
