import { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import AppError from "../../errors/AppError";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import pick from "../../utils/pick";
import { buildListQuery } from "../../utils/queryBuilder";
import { Faq } from "./faqs.model";

const searchFields = ["question", "answer"];
const createFields = ["question", "answer"];
const updateFields = ["question", "answer"];

const ensureValidId = (id: string) => {
  if (!isValidObjectId(id)) throw new AppError(400, "Invalid faq id");
};

const getAll = catchAsync(async (req: Request, res: Response) => {
  const { filter, sort, skip, limit, meta } = buildListQuery(
    req.query,
    searchFields,
  );
  const [data, total] = await Promise.all([
    Faq.find(filter).sort(sort).skip(skip).limit(limit),
    Faq.countDocuments(filter),
  ]);
  sendResponse(res, {
    statusCode: 200,
    message: "FAQs retrieved successfully",
    data,
    meta: meta(total),
  });
});

const getOne = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Faq.findById(req.params.id);
  if (!data) throw new AppError(404, "FAQ not found");
  sendResponse(res, {
    statusCode: 200,
    message: "FAQ retrieved successfully",
    data,
  });
});

const create = catchAsync(async (req: Request, res: Response) => {
  const payload = pick(req.body, createFields);
  const data = await Faq.create(payload);
  sendResponse(res, {
    statusCode: 201,
    message: "FAQ created successfully",
    data,
  });
});

const update = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const payload = pick(req.body, updateFields);
  const data = await Faq.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  });
  if (!data) throw new AppError(404, "FAQ not found");
  sendResponse(res, {
    statusCode: 200,
    message: "FAQ updated successfully",
    data,
  });
});

const remove = catchAsync(async (req: Request, res: Response) => {
  ensureValidId(req.params.id);
  const data = await Faq.findByIdAndDelete(req.params.id);
  if (!data) throw new AppError(404, "FAQ not found");
  sendResponse(res, {
    statusCode: 200,
    message: "FAQ deleted successfully",
    data,
  });
});

export const FaqController = { getAll, getOne, create, update, remove };
