import { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import AppError from "../../errors/AppError";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import pick from "../../utils/pick";
import { buildListQuery } from "../../utils/queryBuilder";
import { Testimonial } from "./testimonials.model";

const searchFields = ["name", "designation", "message"];
const createFields = ["name", "designation", "image", "message"];
const updateFields = ["name", "designation", "image", "message"];

const ensureValidId = (id: string) => {
  if (!isValidObjectId(id)) throw new AppError(400, "Invalid testimonial id");
};

const getAll = catchAsync(async (req: Request, res: Response) => {
  const { filter, sort, skip, limit, meta } = buildListQuery(req.query, searchFields);
  const [data, total] = await Promise.all([
    Testimonial.find(filter).sort(sort).skip(skip).limit(limit),
    Testimonial.countDocuments(filter),
  ]);
  sendResponse(res, { statusCode: 200, message: "Testimonials retrieved successfully", data, meta: meta(total) });
});

const getOne = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Testimonial.findById(req.params.id);
  if (!data) throw new AppError(404, "Testimonial not found");
  sendResponse(res, { statusCode: 200, message: "Testimonial retrieved successfully", data });
});

const create = catchAsync(async (req: Request, res: Response) => {
  const data = await Testimonial.create(pick(req.body, createFields));
  sendResponse(res, { statusCode: 201, message: "Testimonial created successfully", data });
});

const update = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Testimonial.findByIdAndUpdate(req.params.id, pick(req.body, updateFields), {
    new: true,
    runValidators: true,
  });
  if (!data) throw new AppError(404, "Testimonial not found");
  sendResponse(res, { statusCode: 200, message: "Testimonial updated successfully", data });
});

const remove = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Testimonial.findByIdAndDelete(req.params.id);
  if (!data) throw new AppError(404, "Testimonial not found");
  sendResponse(res, { statusCode: 200, message: "Testimonial deleted successfully", data });
});

export const TestimonialController = { getAll, getOne, create, update, remove };
