import { Request, Response } from "express";
import {
  addProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
} from "../services/ProductService";

export const createProduct = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const product = await addProduct(req.body);
    res.status(201).json({ success: true, data: product });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const listAllProducts = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const products = await getAllProducts();
    res.status(200).json({ success: true, data: products });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProducts = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { id } = req.params;

    if (typeof id !== "string") {
      res.status(400).json({ success: false, message: "Invalid product ID" });
      return;
    }

    const product = await updateProduct(id, req.body);
    if (!product) {
      res.status(404).json({ success: false, message: "Product not found" });
      return;
    }
    res.status(200).json({ success: true, data: product });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const removeProduct = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { id } = req.params;

    if (typeof id !== "string") {
      res.status(400).json({ success: false, message: "Invalid product ID" });
      return;
    }

    await deleteProduct(id);
    res
      .status(200)
      .json({ success: true, message: "Product deleted successfully" });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};
