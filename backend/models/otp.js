import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { mailSender } from "../services/mailSender";

const otpSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
  otp: {
    type: String,
    required: true,
  },
  otp_type: {
    type: String,
    enum: ["email_verification", "password_reset"],
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 60 * 5,
  },
});

otpSchema.pre("save", async function (next) {
  if (this.isNew) {
    const salt = await bcrypt.genSalt(10);
    await sendVerificationEmail(this.email, this.otp, this.otp_type);
    this.otp = await bcrypt.hash(this.otp, salt);
  }
  next();
});

otpSchema.methods.compareOtp = async function (otp) {
  return await bcrypt.compare(otp, this.otp);
};

async function sendVerificationEmail(email, otp, otp_type) {
  try {
    const mailResponse = await mailSender(email, otp, otp_type);
  } catch (error) {
    console.log(error);
    throw new Error("Failed to send verification email");
  }
}

const otp = mongoose.model("Otp", otpSchema);
export default otp;
