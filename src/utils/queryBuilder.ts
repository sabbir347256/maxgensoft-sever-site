import { Request } from "express";
import { FilterQuery } from "mongoose";

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const buildListQuery = (query: Request["query"], searchFields: string[]) => {
  const search = typeof query.search === "string" ? query.search.trim() : "";
  const page = Math.max(Number(query.page) || 0, 0);
  const limit = page > 0 ? Math.min(Math.max(Number(query.limit) || 10, 1), 100) : 0;
  const skip = page > 0 ? (page - 1) * limit : 0;
  const sort = query.sort === "createdAt" ? "createdAt" : "-createdAt";

  const filter: FilterQuery<any> = {};
  if (search && searchFields.length) {
    filter.$or = searchFields.map((field) => ({ [field]: { $regex: escapeRegex(search), $options: "i" } }));
  }

  const meta = (total: number) =>
    page > 0 ? { page, limit, total, totalPages: Math.ceil(total / limit) } : undefined;

  return { filter, sort, skip, limit, meta };
};
