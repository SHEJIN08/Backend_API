import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as userRepo from "../repositories/UserRepository";
import { IUserData } from "../repositories/UserRepository";

export const register = async (data: IUserData) => {
  const existingUser = await userRepo.findUserByEmail(data.email);
  if (existingUser) {
    throw new Error("Email is already registered");
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(data.password as string, salt);

  const newUser = await userRepo.createUserRecord({
    ...data,
    password: hashedPassword,
  });

  return newUser;
};

export const login = async (email: string, password: string) => {
  const user = await userRepo.findUserByEmail(email);
  if (!user) {
    throw new Error("Invalid Credentials");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("Invalid Credentials");
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET as string,
    { expiresIn: "1d" },
  );

  return { token, user: { id: user.id, email: user.email, role: user.role } };
};
