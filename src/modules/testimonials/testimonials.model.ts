import { Schema, model } from "mongoose";
import { toJSONOptions } from "../../utils/schemaOptions";
import { ITestimonial } from "./testimonials.interface";

const schema = new Schema<ITestimonial>(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
    designation: { type: String, required: [true, "Designation is required"], trim: true },
    image: { type: String, required: [true, "Image is required"], trim: true },
    message: { type: String, required: [true, "Message is required"], trim: true },
  },
  { timestamps: true, toJSON: toJSONOptions }
);

export const Testimonial = model<ITestimonial>("Testimonial", schema);
