import mongoose, { Schema } from "mongoose";

export interface IUser {
  _id: string;
  email: string;
  password: string;
  role: "USER" | "ADMIN";
}

const UserSchema = new Schema<IUser>(
  {
    _id: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["USER", "ADMIN"], default: "USER" },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("User", UserSchema);
