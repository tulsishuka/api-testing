// import { Request, Response } from "express";
// import * as authService from "../services/auth.service";
// import { asyncHandler } from "../middleware/async.middleware";
// import { generateToken } from "../utils/generateToken";
// import { sendEmail } from "../utils/sendEmail";

// export const register = asyncHandler(async (req: Request, res: Response) => {
//   const user = await authService.registerUser(req.body);

//   await sendEmail(
//     user.email,
//     "Verify your account",
//     `Your OTP for account verification is: ${user.otp}`
//   );

//   res.status(201).json({ message: "Registered successfully. Check your email for OTP." });
// });

// export const verify = asyncHandler(async (req: Request, res: Response) => {
//   const { email, otp } = req.body;
//   await authService.verifyOtp(email, otp);
//   res.json({ message: "Account verified successfully" });
// });

// export const login = asyncHandler(async (req: Request, res: Response) => {
//   const { email, password } = req.body;
//   const user = await authService.loginUser(email, password);

//   const token = generateToken(user._id.toString());
//   res.json({ token, message: "Login successful" });
// });

// export const forgot = asyncHandler(async (req: Request, res: Response) => {
//   const { email } = req.body;
//   const otp = await authService.forgotPassword(email);

//   await sendEmail(
//     email,
//     "Password Reset OTP",
//     `Your OTP to reset password is: ${otp}`
//   );

//   res.json({ message: "Reset OTP sent to your email" });
// });

// export const reset = asyncHandler(async (req: Request, res: Response) => {
//   const { email, otp, password } = req.body;
//   await authService.resetPassword(email, otp, password);
//   res.json({ message: "Password reset successful" });
// });


import { Request, Response } from "express";
import * as authService from "../services/auth.service";
import { asyncHandler } from "../middleware/async.middleware";
import { generateToken } from "../utils/generateToken";

// ----------------- REGISTER -----------------
export const register = asyncHandler(async (req: Request, res: Response) => {
  const user = await authService.registerUser(req.body);
  res.status(201).json({ message: "Registered successfully. Check your email for OTP." });
});

// ----------------- VERIFY OTP -----------------
export const verify = asyncHandler(async (req: Request, res: Response) => {
  const { email, otp } = req.body;
  await authService.verifyOtp(email, otp);
  res.json({ message: "Account verified successfully" });
});

// ----------------- LOGIN -----------------
export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await authService.loginUser(email, password);

  const token = generateToken(user._id.toString());
  res.json({ token, message: "Login successful" });
});

// ----------------- FORGOT PASSWORD -----------------
export const forgot = asyncHandler(async (req: Request, res: Response) => {
  await authService.forgotPassword(req.body.email);
  res.json({ message: "Reset OTP sent to your email" });
});

// ----------------- RESET PASSWORD -----------------
export const reset = asyncHandler(async (req: Request, res: Response) => {
  const { email, otp, password } = req.body;
  await authService.resetPassword(email, otp, password);
  res.json({ message: "Password reset successful" });
});