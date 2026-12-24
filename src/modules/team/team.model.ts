import { Schema, model } from "mongoose";
import { toJSONOptions } from "../../utils/schemaOptions";
import { ITeam } from "./team.interface";

const schema = new Schema<ITeam>(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
    role: { type: String, required: [true, "Role is required"], trim: true },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Enter a valid email"],
    },
    phone: { type: String, trim: true },
    image: { type: String, required: [true, "Image is required"], trim: true },
    bio: { type: String, trim: true },
  },
  { timestamps: true, toJSON: toJSONOptions }
);

export const Team = model<ITeam>("Team", schema);