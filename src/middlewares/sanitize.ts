import { RequestHandler } from "express";
import AppError from "../errors/AppError";

const hasUnsafeKey = (value: unknown): boolean => {
  if (Array.isArray(value)) return value.some(hasUnsafeKey);
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).some(
      ([key, item]) => key.startsWith("$") || key.includes(".") || hasUnsafeKey(item)
    );
  }
  return false;
};

export const sanitizeInput: RequestHandler = (req, _res, next) => {
  req.body = req.body ?? {};
  if (hasUnsafeKey(req.body) || hasUnsafeKey(req.query)) {
    return next(new AppError(400, "Invalid characters in request keys"));
  }
  next();
};