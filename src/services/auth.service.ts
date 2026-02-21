
// import { User } from "../models/user.model";
// import bcrypt from "bcryptjs";
// import crypto from "crypto";
// import { AppError } from "../utils/AppError";
// import { sendEmail } from "../utils/sendEmail";

// export const registerUser = async (data: any) => {
//   const existing = await User.findOne({ email: data.email });
//   if (existing) throw new AppError("User already exists", 400);

//   const hashedPassword = await bcrypt.hash(data.password, 12);

//   const otp = Math.floor(100000 + Math.random() * 900000).toString();

//   const user = await User.create({
//     name: data.name,
//     email: data.email,
//     password: hashedPassword,
//     otp,
//     otpExpires: new Date(Date.now() + 10 * 60 * 1000), 
//   });

//   return user;
// };

// export const verifyOtp = async (email: string, otp: string) => {
//   const user = await User.findOne({ email });
//   if (!user) throw new AppError("User not found", 404);

//   if (user.otp !== otp) throw new AppError("Invalid OTP", 400);
//   if (user.otpExpires! < new Date()) throw new AppError("OTP expired", 400);

//   user.isVerified = true;
//   user.otp = undefined;
//   user.otpExpires = undefined;

//   await user.save();
// };

// export const loginUser = async (email: string, password: string) => {
//   const user = await User.findOne({ email });
//   if (!user || !user.isVerified) throw new AppError("Invalid credentials", 401);

//   const match = await bcrypt.compare(password, user.password);
//   if (!match) throw new AppError("Invalid credentials", 401);

//   return user;
// };

// // export const forgotPassword = async (email: string) => {
// //   const user = await User.findOne({ email });
// //   if (!user) throw new AppError("User not found", 404);

// //   const otp = Math.floor(100000 + Math.random() * 900000).toString();
// //   user.resetToken = otp;
// //   user.resetTokenExpires = new Date(Date.now() + 10 * 60 * 1000);

// //   await user.save();
// //   return otp;
// // };

// // export const resetPassword = async (email: string, otp: string, newPassword: string) => {
// //   const user = await User.findOne({ email, resetToken: otp });
// //   if (!user) throw new AppError("Invalid or expired OTP", 400);
// //   if (user.resetTokenExpires! < new Date()) throw new AppError("OTP expired", 400);

// //   user.password = await bcrypt.hash(newPassword, 12);
// //   user.resetToken = undefined;
// //   user.resetTokenExpires = undefined;

// //   await user.save();
// // };




// export const forgotPassword = async (email: string) => {
//   const user = await User.findOne({ email });
//   if (!user) throw new AppError("User not found", 404);

//   // Generate 6-digit numeric OTP
//   const otp = crypto.randomInt(100000, 1000000).toString();

//   // Store OTP and expiry
//   user.resetToken = otp;  // store plain OTP for dev/testing
//   user.resetTokenExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 min

//   await user.save();

//   // Send OTP to user's email
//   await sendEmail(user.email, "Password Reset OTP", `Your OTP is: ${otp}`);

//   return otp;
// };

// // Reset password: user provides email + OTP + new password
// export const resetPassword = async (email: string, otp: string, newPassword: string) => {
//   const user = await User.findOne({ email, resetToken: otp });
//   if (!user) throw new AppError("Invalid or expired OTP", 400);
//   if (user.resetTokenExpires! < new Date()) throw new AppError("OTP expired", 400);

//   // Hash new password
//   user.password = await bcrypt.hash(newPassword, 12);

//   // Clear OTP fields
//   user.resetToken = undefined;
//   user.resetTokenExpires = undefined;

//   await user.save();
// };






import { User } from "../models/user.model";
import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError";
import { sendEmail } from "../utils/sendEmail";

// ----------------- REGISTER -----------------
export const registerUser = async (data: any) => {
  const existing = await User.findOne({ email: data.email });
  if (existing) throw new AppError("User already exists", 400);

  const hashedPassword = await bcrypt.hash(data.password, 12);

  // Generate 6-digit numeric OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  const user = await User.create({
    name: data.name,
    email: data.email,
    password: hashedPassword,
    otp,
    otpExpires: new Date(Date.now() + 10 * 60 * 1000), // 10 min expiry
  });

  // Send OTP to email
  await sendEmail(user.email, "Verify your account", `Your OTP is: ${otp}`);

  return user;
};

// ----------------- VERIFY OTP -----------------
export const verifyOtp = async (email: string, otp: string) => {
  const user = await User.findOne({ email });
  if (!user) throw new AppError("User not found", 404);

  if (user.otp !== otp) throw new AppError("Invalid OTP", 400);
  if (user.otpExpires! < new Date()) throw new AppError("OTP expired", 400);

  user.isVerified = true;
  user.otp = undefined;
  user.otpExpires = undefined;

  await user.save();
};

// ----------------- LOGIN -----------------
export const loginUser = async (email: string, password: string) => {
  const user = await User.findOne({ email });
  if (!user || !user.isVerified) throw new AppError("Invalid credentials", 401);

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new AppError("Invalid credentials", 401);

  return user;
};

// ----------------- FORGOT PASSWORD -----------------
export const forgotPassword = async (email: string) => {
  const user = await User.findOne({ email });
  if (!user) throw new AppError("User not found", 404);

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  user.resetToken = otp; // plain numeric OTP
  user.resetTokenExpires = new Date(Date.now() + 10 * 60 * 1000);

  await user.save();

  // Send OTP via email
  await sendEmail(user.email, "Password Reset OTP", `Your OTP is: ${otp}`);

  return otp;
};

// ----------------- RESET PASSWORD -----------------
export const resetPassword = async (email: string, otp: string, newPassword: string) => {
  const user = await User.findOne({ email, resetToken: otp });
  if (!user) throw new AppError("Invalid or expired OTP", 400);
  if (user.resetTokenExpires! < new Date()) throw new AppError("OTP expired", 400);

  user.password = await bcrypt.hash(newPassword, 12);
  user.resetToken = undefined;
  user.resetTokenExpires = undefined;

  await user.save();
};