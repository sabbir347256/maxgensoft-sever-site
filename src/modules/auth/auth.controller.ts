import { Request, Response } from "express";
import AppError from "../../errors/AppError";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { createToken } from "../../utils/jwt";
import { User, isPasswordMatched } from "../user/user.model";
import { IChangePassword, ILogin } from "./auth.interface";

const register = catchAsync(async (req: Request, res: Response) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) {
    throw new AppError(400, "Name, email and password are required");
  }

  const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
  if (existingUser) {
    throw new AppError(409, "User already exists with this email");
  }

  const user = await User.create({
    name,
    email,
    password,
    role: role === "superadmin" ? "superadmin" : "admin",
    isActive: true,
  });

  const token = createToken({ id: String(user._id), email: user.email, role: user.role, name: user.name });
  sendResponse(res, { statusCode: 201, message: "User registered successfully", data: { token, user } });
});

const login = catchAsync(async (req: Request, res: Response) => {
  const { email, password } = req.body as ILogin;
  if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
    throw new AppError(400, "Email and password are required");
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");
  if (!user || !(await isPasswordMatched(password, user.password))) {
    throw new AppError(401, "Invalid email or password");
  }
  if (!user.isActive) throw new AppError(403, "This account is deactivated");

  const token = createToken({ id: String(user._id), email: user.email, role: user.role, name: user.name });
  sendResponse(res, { statusCode: 200, message: "Login successful", data: { token, user } });
});

const getMe = catchAsync(async (req: Request, res: Response) => {
  const user = await User.findById(req.user?.id);
  if (!user) throw new AppError(404, "User not found");
  sendResponse(res, { statusCode: 200, message: "Profile retrieved successfully", data: user });
});

const changePassword = catchAsync(async (req: Request, res: Response) => {
  const { oldPassword, newPassword } = req.body as IChangePassword;
  if (typeof oldPassword !== "string" || typeof newPassword !== "string" || !oldPassword) {
    throw new AppError(400, "Old password and new password are required");
  }
  if (newPassword.length < 6) throw new AppError(400, "New password must be at least 6 characters");

  const user = await User.findById(req.user?.id).select("+password");
  if (!user) throw new AppError(404, "User not found");
  if (!(await isPasswordMatched(oldPassword, user.password))) throw new AppError(400, "Old password is incorrect");

  user.password = newPassword;
  user.passwordChangedAt = new Date(Date.now() - 1000);
  await user.save();

  const token = createToken({ id: String(user._id), email: user.email, role: user.role, name: user.name });
  sendResponse(res, { statusCode: 200, message: "Password changed successfully", data: { token } });
});

export const AuthController = { register, login, getMe, changePassword };
