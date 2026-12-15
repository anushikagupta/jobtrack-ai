import bcrypt from "bcryptjs";
import User from "../models/Users.js";

export const createUser = async (userData) => {
  const existingUser = await User.findOne({ email: userData.email });
  if (existingUser) return null;
  const passwordHash = await bcrypt.hash(userData.password, 10);
  const user = await User.create({ ...userData, passwordHash });

  return user;
};

export const loginAuthUser = async (email, password) => {
  const user = await User.findOne({ email }).select("+passwordHash");
  if (!user) return null;

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) return null;

  return user;
};
