import { Schema, model } from "mongoose";
import { toJSONOptions } from "../../utils/schemaOptions";
import { IFaq } from "./faqs.interface";

const schema = new Schema<IFaq>(
  {
    question: {
      type: String,
      required: [true, "Question is required"],
      trim: true,
    },
    answer: {
      type: String,
      required: [true, "Answer is required"],
      trim: true,
    },
  },
  { timestamps: true, toJSON: toJSONOptions },
);

export const Faq = model<IFaq>("Faq", schema);
