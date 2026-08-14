import UserModel from "../models/User";
import { prisma } from "../config/db";

export interface IUserData {
  email: string;
  password: string;
  role: "USER" | "ADMIN";
}

export const findUserByEmail = async (email: string) => {
  return await prisma.user.findUnique({ where: { email } });
};

export const createUserRecord = async (data: IUserData) => {
  const sqlUser = await prisma.user.create({
    data: {
      email: data.email,
      password: data.password,
      role: data.role || "USER",
    },
  });

  try {
    const mongoUser = await UserModel.create({
      _id: sqlUser.id,
      email: sqlUser.email,
      password: sqlUser.password,
      role: sqlUser.role,
    });

    return mongoUser;
  } catch (error) {
    await prisma.user.delete({ where: { id: sqlUser.id } });
    throw new Error(
      "Failed to sync User to MongoDB. Postgres write rolled back.",
    );
  }
};
