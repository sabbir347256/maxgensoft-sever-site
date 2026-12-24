import { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import AppError from "../../errors/AppError";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import pick from "../../utils/pick";
import { buildListQuery } from "../../utils/queryBuilder";
import { Project } from "./projects.model";

const searchFields = ["title", "category", "client", "description"];
const createFields = ["title", "category", "client", "image", "description", "details"];
const updateFields = ["title", "category", "client", "image", "description", "details"];

const ensureValidId = (id: string) => {
  if (!isValidObjectId(id)) throw new AppError(400, "Invalid project id");
};

const getAll = catchAsync(async (req: Request, res: Response) => {
  const { filter, sort, skip, limit, meta } = buildListQuery(req.query, searchFields);
  const [data, total] = await Promise.all([
    Project.find(filter).sort(sort).skip(skip).limit(limit),
    Project.countDocuments(filter),
  ]);
  sendResponse(res, { statusCode: 200, message: "Projects retrieved successfully", data, meta: meta(total) });
});

const getOne = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Project.findById(req.params.id);
  if (!data) throw new AppError(404, "Project not found");
  sendResponse(res, { statusCode: 200, message: "Project retrieved successfully", data });
});

const create = catchAsync(async (req: Request, res: Response) => {
  const data = await Project.create(pick(req.body, createFields));
  sendResponse(res, { statusCode: 201, message: "Project created successfully", data });
});

const update = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Project.findByIdAndUpdate(req.params.id, pick(req.body, updateFields), {
    new: true,
    runValidators: true,
  });
  if (!data) throw new AppError(404, "Project not found");
  sendResponse(res, { statusCode: 200, message: "Project updated successfully", data });
});

const remove = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Project.findByIdAndDelete(req.params.id);
  if (!data) throw new AppError(404, "Project not found");
  sendResponse(res, { statusCode: 200, message: "Project deleted successfully", data });
});

export const ProjectController = { getAll, getOne, create, update, remove };
