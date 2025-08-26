import bcrypt from "bcryptjs";
import db from "../models/index";
import { UserAttributes } from "../models/user";

const salt = bcrypt.genSaltSync(10);

// ==========================
// Hash password
// ==========================
const hashUserPassword = async (password: string): Promise<string> => {
  return bcrypt.hashSync(password, salt);
};

// ==========================
// Tạo user mới
// ==========================
const createNewUser = async (data: Partial<UserAttributes>): Promise<UserAttributes> => {
  const hashPassword = await hashUserPassword(data.password!);

  // ⚠️ fix type bằng 'as any' để TS không complain
  const user = await db.User.create({
    email: data.email!,
    password: hashPassword,
    firstName: data.firstName,
    lastName: data.lastName,
    address: data.address,
    phoneNumber: data.phoneNumber,
    gender: data.gender,
    roleId: data.roleId,
    positionId: data.positionId,
    image: data.image,
  } as any);

  return user.get({ plain: true });
};

// ==========================
// Lấy tất cả user
// ==========================
const getAllUser = async (): Promise<UserAttributes[]> => {
  const users = await db.User.findAll();
  return users.map(u => u.get({ plain: true }));
};

// ==========================
// Lấy user theo ID
// ==========================
const getUserInfoById = async (userId: string | number): Promise<UserAttributes | null> => {
  const id = typeof userId === "string" ? Number(userId) : userId;
  const user = await db.User.findByPk(id);
  return user ? user.get({ plain: true }) : null;
};

// ==========================
// Cập nhật user
// ==========================
const updateUser = async (data: Partial<UserAttributes> & { id: number }): Promise<UserAttributes | null> => {
  const user = await db.User.findByPk(data.id);
  if (!user) return null;

  const updatableFields: (keyof UserAttributes)[] = [
    "firstName", "lastName", "address", "phoneNumber",
    "gender", "roleId", "positionId", "image"
  ];

  updatableFields.forEach(field => {
    if (data[field] !== undefined) user.set(field, data[field] as any);
  });

  await user.save();
  return user.get({ plain: true });
};

// ==========================
// Xóa user theo ID
// ==========================
const deleteUserById = async (userId: string | number): Promise<boolean> => {
  const id = typeof userId === "string" ? Number(userId) : userId;
  const user = await db.User.findByPk(id);
  if (!user) return false;

  await user.destroy();
  return true;
};

export default {
  createNewUser,
  getAllUser,
  getUserInfoById,
  updateUser,
  deleteUserById,
};