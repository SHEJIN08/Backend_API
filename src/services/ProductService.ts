import * as productRepo from "../repositories/ProductRepository";
import { IProductData } from "../repositories/ProductRepository";

export const addProduct = async (data: IProductData) => {
  if (data.price <= 0) throw new Error("Price must be greater than zero");
  if (data.stock < 1) throw new Error("Stock must be greater than zero");
  return await productRepo.createProductRecord(data);
};

export const getAllProducts = async () => {
  return await productRepo.findAllProductRecords();
};

export const updateProduct = async (
  id: string,
  data: Partial<IProductData>,
) => {
  if (data.price !== undefined && data.price <= 0) {
    throw new Error("Price must be greater than zero");
  }
  if (data.stock !== undefined && data.stock < 1)
    throw new Error("Stock must be greater than zero");
  return await productRepo.updateProductRecord(id, data);
};

export const deleteProduct = async (id: string) => {
  return await productRepo.deleteProductRecord(id);
};
