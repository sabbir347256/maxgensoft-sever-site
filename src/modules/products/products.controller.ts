import { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import AppError from "../../errors/AppError";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import pick from "../../utils/pick";
import { buildListQuery } from "../../utils/queryBuilder";
import { Product } from "./products.model";

const searchFields = ["name", "category", "description"];
const createFields = ["name", "category", "price", "stock", "image", "description"];
const updateFields = ["name", "category", "price", "stock", "image", "description"];

const ensureValidId = (id: string) => {
  if (!isValidObjectId(id)) throw new AppError(400, "Invalid product id");
};

const getAll = catchAsync(async (req: Request, res: Response) => {
  const { filter, sort, skip, limit, meta } = buildListQuery(req.query, searchFields);
  const [data, total] = await Promise.all([
    Product.find(filter).sort(sort).skip(skip).limit(limit),
    Product.countDocuments(filter),
  ]);
  sendResponse(res, { statusCode: 200, message: "Products retrieved successfully", data, meta: meta(total) });
});

const getOne = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Product.findById(req.params.id);
  if (!data) throw new AppError(404, "Product not found");
  sendResponse(res, { statusCode: 200, message: "Product retrieved successfully", data });
});

const create = catchAsync(async (req: Request, res: Response) => {
  const data = await Product.create(pick(req.body, createFields));
  sendResponse(res, { statusCode: 201, message: "Product created successfully", data });
});

const update = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Product.findByIdAndUpdate(req.params.id, pick(req.body, updateFields), {
    new: true,
    runValidators: true,
  });
  if (!data) throw new AppError(404, "Product not found");
  sendResponse(res, { statusCode: 200, message: "Product updated successfully", data });
});

const remove = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Product.findByIdAndDelete(req.params.id);
  if (!data) throw new AppError(404, "Product not found");
  sendResponse(res, { statusCode: 200, message: "Product deleted successfully", data });
});

export const ProductController = { getAll, getOne, create, update, remove };
