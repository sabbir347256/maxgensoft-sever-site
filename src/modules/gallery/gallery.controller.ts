import { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import AppError from "../../errors/AppError";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import pick from "../../utils/pick";
import { buildListQuery } from "../../utils/queryBuilder";
import { uploadToCpanel, deleteFromCpanel } from "../../utils/cpanelUpload";
import { Gallery } from "./gallery.model";

const searchFields = ["title"];
const createFields = ["title", "image"];
const updateFields = ["title", "image"];

const ensureValidId = (id: string) => {
  if (!isValidObjectId(id)) throw new AppError(400, "Invalid gallery image id");
};

const isInvalidImageUrl = (val: unknown) =>
  typeof val !== "string" || !val.trim() || val.endsWith("/undefined");

const getAll = catchAsync(async (req: Request, res: Response) => {
  const { filter, sort, skip, limit, meta } = buildListQuery(
    req.query,
    searchFields,
  );
  const [data, total] = await Promise.all([
    Gallery.find(filter).sort(sort).skip(skip).limit(limit),
    Gallery.countDocuments(filter),
  ]);
  sendResponse(res, {
    statusCode: 200,
    message: "Gallery images retrieved successfully",
    data,
    meta: meta(total),
  });
});

const getOne = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Gallery.findById(req.params.id);
  if (!data) throw new AppError(404, "Gallery image not found");
  sendResponse(res, {
    statusCode: 200,
    message: "Gallery image retrieved successfully",
    data,
  });
});

const create = catchAsync(async (req: Request, res: Response) => {
  const payload = pick(req.body, createFields);

  if (req.file) {
    payload.image = await uploadToCpanel(req.file);
  } else if (isInvalidImageUrl(payload.image)) {
    throw new AppError(400, "Valid image file is required");
  }

  const data = await Gallery.create(payload);
  sendResponse(res, {
    statusCode: 201,
    message: "Gallery image created successfully",
    data,
  });
});

const update = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const existing = await Gallery.findById(req.params.id);
  if (!existing) throw new AppError(404, "Gallery image not found");

  const payload = pick(req.body, updateFields);

  if (req.file) {
    const newUrl = await uploadToCpanel(req.file);
    await deleteFromCpanel(existing.image);
    payload.image = newUrl;
  } else if (payload.image !== undefined && isInvalidImageUrl(payload.image)) {
    delete payload.image;
  }

  const data = await Gallery.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  });

  sendResponse(res, {
    statusCode: 200,
    message: "Gallery image updated successfully",
    data,
  });
});

const remove = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Gallery.findByIdAndDelete(req.params.id);
  if (!data) throw new AppError(404, "Gallery image not found");
  await deleteFromCpanel(data.image);
  sendResponse(res, {
    statusCode: 200,
    message: "Gallery image deleted successfully",
    data,
  });
});

export const GalleryController = { getAll, getOne, create, update, remove };
