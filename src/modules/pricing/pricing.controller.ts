import { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import AppError from "../../errors/AppError";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import pick from "../../utils/pick";
import { buildListQuery } from "../../utils/queryBuilder";
import { Pricing } from "./pricing.model";

const searchFields = ["name"];
const createFields = ["name", "price", "period", "featured", "features"];
const updateFields = ["name", "price", "period", "featured", "features"];

const ensureValidId = (id: string) => {
  if (!isValidObjectId(id)) throw new AppError(400, "Invalid pricing plan id");
};

const getAll = catchAsync(async (req: Request, res: Response) => {
  const { filter, sort, skip, limit, meta } = buildListQuery(req.query, searchFields);
  const [data, total] = await Promise.all([
    Pricing.find(filter).sort(sort).skip(skip).limit(limit),
    Pricing.countDocuments(filter),
  ]);
  sendResponse(res, { statusCode: 200, message: "Pricing plans retrieved successfully", data, meta: meta(total) });
});

const getOne = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Pricing.findById(req.params.id);
  if (!data) throw new AppError(404, "Pricing plan not found");
  sendResponse(res, { statusCode: 200, message: "Pricing plan retrieved successfully", data });
});

const create = catchAsync(async (req: Request, res: Response) => {
  const data = await Pricing.create(pick(req.body, createFields));
  sendResponse(res, { statusCode: 201, message: "Pricing plan created successfully", data });
});

const update = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Pricing.findByIdAndUpdate(req.params.id, pick(req.body, updateFields), {
    new: true,
    runValidators: true,
  });
  if (!data) throw new AppError(404, "Pricing plan not found");
  sendResponse(res, { statusCode: 200, message: "Pricing plan updated successfully", data });
});

const remove = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Pricing.findByIdAndDelete(req.params.id);
  if (!data) throw new AppError(404, "Pricing plan not found");
  sendResponse(res, { statusCode: 200, message: "Pricing plan deleted successfully", data });
});

export const PricingController = { getAll, getOne, create, update, remove };
