import { ErrorRequestHandler } from "express";
import mongoose from "mongoose";
import config from "../config";
import AppError from "../errors/AppError";

type ErrorSource = { path: string; message: string };

const globalErrorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  let statusCode = 500;
  let message = "Something went wrong";
  let errorSources: ErrorSource[] = [];

  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
  } else if (error instanceof mongoose.Error.ValidationError) {
    statusCode = 400;
    errorSources = Object.values(error.errors).map((item) => ({ path: item.path, message: item.message }));
    message = errorSources.map((item) => item.message).join(", ");
  } else if (error instanceof mongoose.Error.CastError) {
    statusCode = 400;
    message = `Invalid ${error.path}`;
  } else if (error?.code === 11000) {
    statusCode = 409;
    const field = Object.keys(error.keyValue || {})[0] || "value";
    message = `${field} already exists`;
  } else if (error?.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Session expired. Please login again";
  } else if (error?.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid token";
  } else if (error?.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Invalid JSON body";
  } else if (error instanceof Error && config.env !== "production") {
    message = error.message;
  }

  if (statusCode === 500) console.error(error);

  res.status(statusCode).json({
    success: false,
    message,
    errorSources,
    stack: config.env === "development" ? error?.stack : undefined,
  });
};

export default globalErrorHandler;
