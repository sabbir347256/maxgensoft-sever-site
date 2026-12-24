import { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import AppError from "../../errors/AppError";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { buildListQuery } from "../../utils/queryBuilder";
import { User } from "./user.model";

const searchFields = ["name", "email"];

const ensureValidId = (id: string) => {
  if (!isValidObjectId(id)) throw new AppError(400, "Invalid user id");
};

const ensurePassword = (password: unknown) => {
  if (typeof password !== "string" || password.length < 6) {
    throw new AppError(400, "Password must be at least 6 characters");
  }
  return password;
};

const getAll = catchAsync(async (req: Request, res: Response) => {
  const { filter, sort, skip, limit, meta } = buildListQuery(req.query, searchFields);
  const [data, total] = await Promise.all([
    User.find(filter).sort(sort).skip(skip).limit(limit),
    User.countDocuments(filter),
  ]);
  sendResponse(res, { statusCode: 200, message: "Users retrieved successfully", data, meta: meta(total) });
});

const getOne = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await User.findById(req.params.id);
  if (!data) throw new AppError(404, "User not found");
  sendResponse(res, { statusCode: 200, message: "User retrieved successfully", data });
});

const create = catchAsync(async (req: Request, res: Response) => {
  const { name, email, password, role, isActive } = req.body;
  const data = await User.create({
    name,
    email,
    password: ensurePassword(password),
    role: role === "superadmin" ? "superadmin" : "admin",
    isActive: isActive !== false,
  });
  sendResponse(res, { statusCode: 201, message: "User created successfully", data });
});

const update = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  ensureValidId(id);
  const { name, email, password, role, isActive } = req.body;

  const user = await User.findById(id).select("+password");
  if (!user) throw new AppError(404, "User not found");

  const isSelf = req.user?.id === id;
  if (isSelf && isActive === false) throw new AppError(400, "You cannot deactivate your own account");
  if (isSelf && role !== undefined && role !== user.role) throw new AppError(400, "You cannot change your own role");

  if (name !== undefined) user.name = name;
  if (email !== undefined) user.email = email;
  if (role !== undefined) user.role = role;
  if (isActive !== undefined) user.isActive = isActive;
  if (password) {
    user.password = ensurePassword(password);
    user.passwordChangedAt = new Date(Date.now() - 1000);
  }

  await user.save();
  sendResponse(res, { statusCode: 200, message: "User updated successfully", data: user });
});

const remove = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  ensureValidId(id);
  if (req.user?.id === id) throw new AppError(400, "You cannot delete your own account");

  const data = await User.findByIdAndDelete(id);
  if (!data) throw new AppError(404, "User not found");
  sendResponse(res, { statusCode: 200, message: "User deleted successfully", data });
});

export const UserController = { getAll, getOne, create, update, remove };
