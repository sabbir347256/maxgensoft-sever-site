import { Schema, model } from "mongoose";
import { toJSONOptions } from "../../utils/schemaOptions";
import { ISubscriber } from "./subscribers.interface";

const schema = new Schema<ISubscriber>(
  {
    email: { type: String, required: [true, "Email is required"], trim: true, lowercase: true, unique: true, match: [/^\S+@\S+\.\S+$/, "Enter a valid email"] },
  },
  { timestamps: true, toJSON: toJSONOptions }
);

export const Subscriber = model<ISubscriber>("Subscriber", schema);
