import { Schema, model } from "mongoose";
import { toJSONOptions } from "../../utils/schemaOptions";
import { IPricing } from "./pricing.interface";

const schema = new Schema<IPricing>(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
    price: { type: Number, required: [true, "Price is required"], min: [0, "Price must be 0 or more"] },
    period: { type: String, required: [true, "Period is required"], enum: { values: ["Monthly", "Yearly"], message: "Invalid period" }, default: "Monthly", trim: true },
    featured: { type: String, required: [true, "Featured is required"], enum: { values: ["yes", "no"], message: "Invalid featured" }, default: "no", trim: true },
    features: { type: [String], default: [], validate: { validator: (value: string[]) => value.length > 0, message: "Features is required" } },
  },
  { timestamps: true, toJSON: toJSONOptions }
);

export const Pricing = model<IPricing>("Pricing", schema);
