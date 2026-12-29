import { Schema, model } from "mongoose";
import { toJSONOptions } from "../../utils/schemaOptions";
import { IProject } from "./projects.interface";

const schema = new Schema<IProject>(
  {
    title: { type: String, required: [true, "Title is required"], trim: true },
    slug: { type: String, trim: true, index: true },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
    },
    client: { type: String, trim: true, default: "" },
    date: { type: String, trim: true, default: "" },
    website: { type: String, trim: true, default: "" },
    image: { type: String, required: [true, "Image is required"], trim: true },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    details: { type: String, trim: true, default: "" },
  },
  { timestamps: true, toJSON: toJSONOptions },
);

export const Project = model<IProject>("Project", schema);
