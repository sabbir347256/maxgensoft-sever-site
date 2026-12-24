import { Schema, model } from "mongoose";
import { toJSONOptions } from "../../utils/schemaOptions";
import { IService } from "./services.interface";

const SERVICE_SUBJECTS = [
  "Web Development",
  "Mobile App Development",
  "UI/UX Design",
  "Digital Marketing",
  "SEO & Analytics",
  "Cloud & DevOps",
  "Cybersecurity",
];

const schema = new Schema<IService>(
  {
    subject: {
      type: String,
      required: [true, "Subject is required"],
      enum: { values: SERVICE_SUBJECTS, message: "Invalid subject" },
      trim: true,
    },
    title: { type: String, required: [true, "Title is required"], trim: true },
    icon: {
      type: String,
      default: "code",
      enum: {
        values: [
          "code",
          "palette",
          "megaphone",
          "chart",
          "cloud",
          "briefcase",
          "shield",
        ],
        message: "Invalid icon",
      },
      trim: true,
    },
    image: { type: String, required: [true, "Image is required"], trim: true },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    details: { type: String, trim: true },
  },
  { timestamps: true, toJSON: toJSONOptions },
);

export const Service = model<IService>("Service", schema);
