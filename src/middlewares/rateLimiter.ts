import { rateLimit } from "express-rate-limit";

const build = (limit: number, message: string) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message },
  });

export const loginLimiter = build(20, "Too many login attempts. Please try again later");
export const registerLimiter = build(10, "Too many registration attempts. Please try again later");
export const publicPostLimiter = build(30, "Too many requests. Please try again later");
