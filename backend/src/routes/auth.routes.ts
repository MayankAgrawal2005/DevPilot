import { Router } from "express";
import { register } from "../controllers/auth.controller";
import { verifyEmailController } from "../controllers/auth.controller";
import { loginController } from "../controllers/auth.controller";
import { authenticate } from "../middlewares/auth.middleware";
import { meController } from "../controllers/auth.controller";

const router = Router();

// Register User
router.post("/register", register);
router.get("/verify-email", verifyEmailController);
router.post("/login", loginController);
router.get("/me", authenticate, meController);
export default router;