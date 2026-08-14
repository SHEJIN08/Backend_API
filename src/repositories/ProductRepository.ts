import { prisma } from "../config/db";
import ProductModel from "../models/Product";

export interface IProductData {
  name: string;
  description: string;
  price: number;
  stock: number;
}

export const createProductRecord = async (data: IProductData) => {
  const sqlProduct = await prisma.product.create({
    data: {
      name: data.name,
      description: data.description,
      price: data.price,
      stock: data.stock,
    },
  });

  try {
    const mongoProduct = await ProductModel.create({
      _id: sqlProduct.id,
      name: sqlProduct.name,
      description: sqlProduct.description,
      price: sqlProduct.price,
      stock: sqlProduct.stock,
    });
    return mongoProduct;
  } catch (error) {
    await prisma.product.delete({ where: { id: sqlProduct.id } });
    throw new Error("Failed to sync to MongoDB. Postgres write rolled back.");
  }
};

export const findAllProductRecords = async () => {
  return await ProductModel.find();
};

export const updateProductRecord = async (
  id: string,
  data: Partial<IProductData>,
) => {
  await prisma.product.update({ where: { id }, data });
  return await ProductModel.findByIdAndUpdate(id, data, { new: true });
};

export const deleteProductRecord = async (id: string) => {
  const deletedSql = await prisma.product.delete({ where: { id } });
  try {
    await ProductModel.findByIdAndDelete(id);
    return deletedSql;
  } catch (error) {
    console.error(`MongoDB failed to delete product ${id}.`);
    throw new Error("Failed to delete from MongoDB.");
  }
};
