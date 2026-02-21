import { Request, Response } from "express";
import * as authService from "../services/auth.service";
import { asyncHandler } from "../middleware/async.middleware";
import { generateToken } from "../utils/generateToken";
import { sendEmail } from "../utils/sendEmail";

// Register user and send OTP for account verification
export const register = asyncHandler(async (req: Request, res: Response) => {
  const user = await authService.registerUser(req.body);

  await sendEmail(
    user.email,
    "Verify your account",
    `Your OTP for account verification is: ${user.otp}`
  );

  res.status(201).json({ message: "Registered successfully. Check your email for OTP." });
});

// Verify account using OTP
export const verify = asyncHandler(async (req: Request, res: Response) => {
  const { email, otp } = req.body;
  await authService.verifyOtp(email, otp);
  res.json({ message: "Account verified successfully" });
});

// Login verified user
export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await authService.loginUser(email, password);

  const token = generateToken(user._id.toString());
  res.json({ token, message: "Login successful" });
});

// Forgot password: user provides old password to reset
export const forgot = asyncHandler(async (req: Request, res: Response) => {
  const { email, oldPassword, newPassword } = req.body;
  await authService.resetPasswordWithOld(email, oldPassword, newPassword);
  res.json({ message: "Password updated successfully using old password." });
});
