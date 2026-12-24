import { Schema, model } from "mongoose";
import { toJSONOptions } from "../../utils/schemaOptions";
import { IGallery } from "./gallery.interface";

const schema = new Schema<IGallery>(
  {
    title: { type: String, required: [true, "Title is required"], trim: true },
    image: { type: String, required: [true, "Image is required"], trim: true },
  },
  { timestamps: true, toJSON: toJSONOptions }
);

export const Gallery = model<IGallery>("Gallery", schema);
