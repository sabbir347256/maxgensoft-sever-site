import { Schema, model } from "mongoose";
import { toJSONOptions } from "../../utils/schemaOptions";
import { IBlog } from "./blogs.interface";

const schema = new Schema<IBlog>(
  {
    title: { type: String, required: [true, "Title is required"], trim: true },
    date: { type: Date, required: [true, "Date is required"] },
    image: { type: String, required: [true, "Image is required"], trim: true },
    youtubeLink: { type: String, default: "", trim: true },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
  },
  { timestamps: true, toJSON: toJSONOptions },
);

export const Blog = model<IBlog>("Blog", schema);
