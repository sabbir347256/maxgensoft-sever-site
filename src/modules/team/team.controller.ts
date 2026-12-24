import { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import AppError from "../../errors/AppError";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import pick from "../../utils/pick";
import { buildListQuery } from "../../utils/queryBuilder";
import { uploadToCpanel, deleteFromCpanel } from "../../utils/cpanelUpload";
import { Team } from "./team.model";

const searchFields = ["name", "role", "email"];
const createFields = ["name", "role", "email", "phone", "image", "bio"];
const updateFields = ["name", "role", "email", "phone", "image", "bio"];

const ensureValidId = (id: string) => {
  if (!isValidObjectId(id)) throw new AppError(400, "Invalid team member id");
};

const getAll = catchAsync(async (req: Request, res: Response) => {
  const { filter, sort, skip, limit, meta } = buildListQuery(
    req.query,
    searchFields,
  );
  const [data, total] = await Promise.all([
    Team.find(filter).sort(sort).skip(skip).limit(limit),
    Team.countDocuments(filter),
  ]);
  sendResponse(res, {
    statusCode: 200,
    message: "Team members retrieved successfully",
    data,
    meta: meta(total),
  });
});

const getOne = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Team.findById(req.params.id);
  if (!data) throw new AppError(404, "Team member not found");
  sendResponse(res, {
    statusCode: 200,
    message: "Team member retrieved successfully",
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

  const data = await Team.create(payload);
  sendResponse(res, {
    statusCode: 201,
    message: "Team member created successfully",
    data,
  });
});

const update = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const existing = await Team.findById(req.params.id);
  if (!existing) throw new AppError(404, "Team member not found");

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

  const data = await Team.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  });

  sendResponse(res, {
    statusCode: 200,
    message: "Team member updated successfully",
    data,
  });
});

const remove = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Team.findByIdAndDelete(req.params.id);
  if (!data) throw new AppError(404, "Team member not found");
  await deleteFromCpanel(data.image);
  sendResponse(res, {
    statusCode: 200,
    message: "Team member deleted successfully",
    data,
  });
});

export const TeamController = { getAll, getOne, create, update, remove };
