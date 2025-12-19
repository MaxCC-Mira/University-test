import { Router } from "express";
import {
  register,
  login,
  me,
  verifyEmail
} from "../controllers/auth.controller.js";
import { auth } from "../middleware/auth.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", auth, me);
router.get("/verify/:token", verifyEmail);

export default router;
