import { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import AppError from "../../errors/AppError";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import pick from "../../utils/pick";
import { buildListQuery } from "../../utils/queryBuilder";
import { Subscriber } from "./subscribers.model";

const searchFields = ["email"];
const createFields = ["email"];
const updateFields = ["email"];

const ensureValidId = (id: string) => {
  if (!isValidObjectId(id)) throw new AppError(400, "Invalid subscriber id");
};

const getAll = catchAsync(async (req: Request, res: Response) => {
  const { filter, sort, skip, limit, meta } = buildListQuery(req.query, searchFields);
  const [data, total] = await Promise.all([
    Subscriber.find(filter).sort(sort).skip(skip).limit(limit),
    Subscriber.countDocuments(filter),
  ]);
  sendResponse(res, { statusCode: 200, message: "Subscribers retrieved successfully", data, meta: meta(total) });
});

const getOne = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Subscriber.findById(req.params.id);
  if (!data) throw new AppError(404, "Subscriber not found");
  sendResponse(res, { statusCode: 200, message: "Subscriber retrieved successfully", data });
});

const create = catchAsync(async (req: Request, res: Response) => {
  const data = await Subscriber.create(pick(req.body, createFields));
  sendResponse(res, { statusCode: 201, message: "Subscriber created successfully", data });
});

const update = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Subscriber.findByIdAndUpdate(req.params.id, pick(req.body, updateFields), {
    new: true,
    runValidators: true,
  });
  if (!data) throw new AppError(404, "Subscriber not found");
  sendResponse(res, { statusCode: 200, message: "Subscriber updated successfully", data });
});

const remove = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Subscriber.findByIdAndDelete(req.params.id);
  if (!data) throw new AppError(404, "Subscriber not found");
  sendResponse(res, { statusCode: 200, message: "Subscriber deleted successfully", data });
});

export const SubscriberController = { getAll, getOne, create, update, remove };
