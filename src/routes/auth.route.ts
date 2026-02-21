import { Router } from "express";
import { register, verify, login, forgot } from "../controllers/auth.controller";
const router = Router();

router.post("/register", register);
router.post("/verify-otp", verify);
router.post("/login", login);
router.post("/forgot-password", forgot);

export default router;

