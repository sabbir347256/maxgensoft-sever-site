import { Schema, model } from "mongoose";
import bcrypt from "bcryptjs";
import config from "../../config";
import { IUser } from "./user.interface";

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Enter a valid email"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false,
    },
    role: { type: String, enum: { values: ["superadmin", "admin"], message: "Invalid role" }, default: "admin" },
    isActive: { type: Boolean, default: true },
    passwordChangedAt: { type: Date },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_doc: unknown, ret: Record<string, any>) => {
        ret.id = String(ret._id);
        delete ret._id;
        delete ret.password;
        delete ret.passwordChangedAt;
        return ret;
      },
    },
  }
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, config.bcryptSaltRounds);
});

export const isPasswordMatched = (plain: string, hashed: string) => bcrypt.compare(plain, hashed);

export const User = model<IUser>("User", userSchema);
