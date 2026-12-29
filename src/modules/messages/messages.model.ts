import { Schema, model } from "mongoose";
import { toJSONOptions } from "../../utils/schemaOptions";
import { IMessage } from "./messages.interface";

const schema = new Schema<IMessage>(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Enter a valid email"],
    },
    phone: { type: String, trim: true },
    subject: { type: String, required: [true, "Subject is required"], trim: true },
    message: { type: String, required: [true, "Message is required"], trim: true },
    status: {
      type: String,
      enum: { values: ["new", "read", "replied"], message: "Invalid status" },
      default: "new",
      trim: true,
    },
  },
  { timestamps: true, toJSON: toJSONOptions }
);

export const Message = model<IMessage>("Message", schema);