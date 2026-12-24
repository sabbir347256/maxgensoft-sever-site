import { Schema, model } from "mongoose";
import { toJSONOptions } from "../../utils/schemaOptions";
import { IProduct } from "./products.interface";

const schema = new Schema<IProduct>(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
    category: { type: String, required: [true, "Category is required"], trim: true },
    price: { type: Number, required: [true, "Price is required"], min: [0, "Price must be 0 or more"] },
    stock: { type: Number, required: [true, "Stock is required"], min: [0, "Stock must be 0 or more"] },
    image: { type: String, required: [true, "Image is required"], trim: true },
    description: { type: String, required: [true, "Description is required"], trim: true },
  },
  { timestamps: true, toJSON: toJSONOptions }
);

export const Product = model<IProduct>("Product", schema);
