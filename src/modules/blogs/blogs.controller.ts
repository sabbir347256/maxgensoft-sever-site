import { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import AppError from "../../errors/AppError";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import pick from "../../utils/pick";
import { buildListQuery } from "../../utils/queryBuilder";
import { uploadToCpanel, deleteFromCpanel } from "../../utils/cpanelUpload";
import { Blog } from "./blogs.model";

const searchFields = ["title", "description"];
const createFields = ["title", "date", "image", "youtubeLink", "description"];
const updateFields = ["title", "date", "image", "youtubeLink", "description"];

const ensureValidId = (id: string) => {
  if (!isValidObjectId(id)) throw new AppError(400, "Invalid blog id");
};

const getAll = catchAsync(async (req: Request, res: Response) => {
  const { filter, sort, skip, limit, meta } = buildListQuery(
    req.query,
    searchFields,
  );
  const [data, total] = await Promise.all([
    Blog.find(filter).sort(sort).skip(skip).limit(limit),
    Blog.countDocuments(filter),
  ]);
  sendResponse(res, {
    statusCode: 200,
    message: "Blogs retrieved successfully",
    data,
    meta: meta(total),
  });
});

const getOne = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Blog.findById(req.params.id);
  if (!data) throw new AppError(404, "Blog not found");
  sendResponse(res, {
    statusCode: 200,
    message: "Blog retrieved successfully",
    data,
  });
});

const create = catchAsync(async (req: Request, res: Response) => {
  const payload = pick(req.body, createFields);

  if (req.file) {
    payload.image = await uploadToCpanel(req.file);
  } else if (
    typeof payload.image !== "string" ||
    !payload.image.trim() ||
    payload.image.endsWith("/undefined")
  ) {
    throw new AppError(400, "Valid image file is required");
  }

  const data = await Blog.create(payload);
  sendResponse(res, {
    statusCode: 201,
    message: "Blog created successfully",
    data,
  });
});

const update = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const existing = await Blog.findById(req.params.id);
  if (!existing) throw new AppError(404, "Blog not found");

  const payload = pick(req.body, updateFields);

  if (req.file) {
    const newUrl = await uploadToCpanel(req.file);
    await deleteFromCpanel(existing.image);
    payload.image = newUrl;
  } else if (
    payload.image !== undefined &&
    (typeof payload.image !== "string" || payload.image.endsWith("/undefined"))
  ) {
    delete payload.image;
  }

  const data = await Blog.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  });

  sendResponse(res, {
    statusCode: 200,
    message: "Blog updated successfully",
    data,
  });
});

const remove = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Blog.findByIdAndDelete(req.params.id);
  if (!data) throw new AppError(404, "Blog not found");
  await deleteFromCpanel(data.image);
  sendResponse(res, {
    statusCode: 200,
    message: "Blog deleted successfully",
    data,
  });
});

export const BlogController = { getAll, getOne, create, update, remove };
