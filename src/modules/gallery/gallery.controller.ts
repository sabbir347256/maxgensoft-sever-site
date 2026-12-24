import { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import AppError from "../../errors/AppError";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import pick from "../../utils/pick";
import { buildListQuery } from "../../utils/queryBuilder";
import { Gallery } from "./gallery.model";

const searchFields = ["title"];
const createFields = ["title", "image"];
const updateFields = ["title", "image"];

const ensureValidId = (id: string) => {
  if (!isValidObjectId(id)) throw new AppError(400, "Invalid gallery image id");
};

const getAll = catchAsync(async (req: Request, res: Response) => {
  const { filter, sort, skip, limit, meta } = buildListQuery(req.query, searchFields);
  const [data, total] = await Promise.all([
    Gallery.find(filter).sort(sort).skip(skip).limit(limit),
    Gallery.countDocuments(filter),
  ]);
  sendResponse(res, { statusCode: 200, message: "Gallery images retrieved successfully", data, meta: meta(total) });
});

const getOne = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Gallery.findById(req.params.id);
  if (!data) throw new AppError(404, "Gallery image not found");
  sendResponse(res, { statusCode: 200, message: "Gallery image retrieved successfully", data });
});

const create = catchAsync(async (req: Request, res: Response) => {
  const data = await Gallery.create(pick(req.body, createFields));
  sendResponse(res, { statusCode: 201, message: "Gallery image created successfully", data });
});

const update = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Gallery.findByIdAndUpdate(req.params.id, pick(req.body, updateFields), {
    new: true,
    runValidators: true,
  });
  if (!data) throw new AppError(404, "Gallery image not found");
  sendResponse(res, { statusCode: 200, message: "Gallery image updated successfully", data });
});

const remove = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Gallery.findByIdAndDelete(req.params.id);
  if (!data) throw new AppError(404, "Gallery image not found");
  sendResponse(res, { statusCode: 200, message: "Gallery image deleted successfully", data });
});

export const GalleryController = { getAll, getOne, create, update, remove };
