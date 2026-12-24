import { Router } from "express";
import auth from "../../middlewares/auth";
import { loginLimiter, registerLimiter } from "../../middlewares/rateLimiter";
import { AuthController } from "./auth.controller";

const router = Router();

router.post("/register", registerLimiter, AuthController.register);
router.post("/login", loginLimiter, AuthController.login);
router.get("/me", auth(), AuthController.getMe);
router.patch("/change-password", auth(), AuthController.changePassword);

export const AuthRoutes = router;
