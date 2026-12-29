import { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import AppError from "../../errors/AppError";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import pick from "../../utils/pick";
import { buildListQuery } from "../../utils/queryBuilder";
import { Message } from "./messages.model";

const searchFields = ["name", "email", "phone", "subject", "message"];
const createFields = ["name", "email", "phone", "subject", "message"];
const updateFields = ["name", "email", "phone", "subject", "message", "status"];

const ensureValidId = (id: string) => {
  if (!isValidObjectId(id)) throw new AppError(400, "Invalid message id");
};

const getAll = catchAsync(async (req: Request, res: Response) => {
  const { filter, sort, skip, limit, meta } = buildListQuery(
    req.query,
    searchFields
  );
  const [data, total] = await Promise.all([
    Message.find(filter).sort(sort).skip(skip).limit(limit),
    Message.countDocuments(filter),
  ]);
  sendResponse(res, {
    statusCode: 200,
    message: "Messages retrieved successfully",
    data,
    meta: meta(total),
  });
});

const getOne = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Message.findById(req.params.id);
  if (!data) throw new AppError(404, "Message not found");
  sendResponse(res, {
    statusCode: 200,
    message: "Message retrieved successfully",
    data,
  });
});

const create = catchAsync(async (req: Request, res: Response) => {
  const data = await Message.create(pick(req.body, createFields));
  sendResponse(res, {
    statusCode: 201,
    message: "Message created successfully",
    data,
  });
});

const update = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Message.findByIdAndUpdate(
    req.params.id,
    pick(req.body, updateFields),
    {
      new: true,
      runValidators: true,
    }
  );
  if (!data) throw new AppError(404, "Message not found");
  sendResponse(res, {
    statusCode: 200,
    message: "Message updated successfully",
    data,
  });
});

const remove = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Message.findByIdAndDelete(req.params.id);
  if (!data) throw new AppError(404, "Message not found");
  sendResponse(res, {
    statusCode: 200,
    message: "Message deleted successfully",
    data,
  });
});

export const MessageController = { getAll, getOne, create, update, remove };