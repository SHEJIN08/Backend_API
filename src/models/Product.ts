import mongoose, { Schema } from "mongoose";

export interface IProduct {
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
}

const ProductSchema = new Schema<IProduct>(
  {
    _id: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Product", ProductSchema);
