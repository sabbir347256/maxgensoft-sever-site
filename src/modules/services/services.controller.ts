import { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import AppError from "../../errors/AppError";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import pick from "../../utils/pick";
import { buildListQuery } from "../../utils/queryBuilder";
import { uploadToCpanel, deleteFromCpanel } from "../../utils/cpanelUpload";
import { Service } from "./services.model";

const searchFields = ["subject", "title", "description", "details"];
const createFields = [
  "subject",
  "title",
  "icon",
  "image",
  "description",
  "details",
];
const updateFields = [
  "subject",
  "title",
  "icon",
  "image",
  "description",
  "details",
];

const subjectIconMap: Record<string, string> = {
  "Web Development": "code",
  "Mobile App Development": "cloud",
  "UI/UX Design": "palette",
  "Digital Marketing": "megaphone",
  "SEO & Analytics": "chart",
  "Cloud & DevOps": "briefcase",
  Cybersecurity: "shield",
};

const ensureValidId = (id: string) => {
  if (!isValidObjectId(id)) throw new AppError(400, "Invalid service id");
};

const getAll = catchAsync(async (req: Request, res: Response) => {
  const { filter, sort, skip, limit, meta } = buildListQuery(
    req.query,
    searchFields,
  );
  const [data, total] = await Promise.all([
    Service.find(filter).sort(sort).skip(skip).limit(limit),
    Service.countDocuments(filter),
  ]);
  sendResponse(res, {
    statusCode: 200,
    message: "Services retrieved successfully",
    data,
    meta: meta(total),
  });
});

const getOne = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Service.findById(req.params.id);
  if (!data) throw new AppError(404, "Service not found");
  sendResponse(res, {
    statusCode: 200,
    message: "Service retrieved successfully",
    data,
  });
});

const create = catchAsync(async (req: Request, res: Response) => {
  const payload = pick(req.body, createFields);

  if (!payload.title && payload.subject) {
    payload.title = payload.subject;
  }

  if (!payload.icon && payload.subject) {
    payload.icon = subjectIconMap[payload.subject] || "code";
  }

  if (!payload.description && payload.details) {
    payload.description = String(payload.details).slice(0, 220);
  }

  if (req.file) {
    payload.image = await uploadToCpanel(req.file);
  } else if (
    typeof payload.image !== "string" ||
    !payload.image.trim() ||
    payload.image.endsWith("/undefined")
  ) {
    throw new AppError(400, "Valid image file is required");
  }

  const data = await Service.create(payload);
  sendResponse(res, {
    statusCode: 201,
    message: "Service created successfully",
    data,
  });
});

const update = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const existing = await Service.findById(req.params.id);
  if (!existing) throw new AppError(404, "Service not found");

  const payload = pick(req.body, updateFields);

  if (payload.subject && !payload.icon) {
    payload.icon = subjectIconMap[payload.subject] || existing.icon || "code";
  }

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

  const data = await Service.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  });

  sendResponse(res, {
    statusCode: 200,
    message: "Service updated successfully",
    data,
  });
});

const remove = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Service.findByIdAndDelete(req.params.id);
  if (!data) throw new AppError(404, "Service not found");
  await deleteFromCpanel(data.image);
  sendResponse(res, {
    statusCode: 200,
    message: "Service deleted successfully",
    data,
  });
});

export const ServiceController = { getAll, getOne, create, update, remove };
