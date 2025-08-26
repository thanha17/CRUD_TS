"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const index_1 = __importDefault(require("../models/index"));
const salt = bcryptjs_1.default.genSaltSync(10);
// Hàm hash password
const hashUserPassword = async (password) => {
    try {
        return bcryptjs_1.default.hashSync(password, salt);
    }
    catch (e) {
        throw e;
    }
};
// Tạo user mới
const createNewUser = async (data) => {
    try {
        const hashPassword = await hashUserPassword(data.password);
        await index_1.default.User.create({
            email: data.email,
            password: hashPassword,
            firstName: data.firstName,
            lastName: data.lastName,
            address: data.address,
            phoneNumber: data.phoneNumber,
            gender: data.gender === "1" ? true : false,
            roleId: data.roleId,
            positionId: data.positionId,
            image: data.image,
        }); // ép kiểu để TS hiểu
        return "OK create a new user successfully!";
    }
    catch (e) {
        throw e;
    }
};
// Lấy tất cả user
const getAllUser = async () => {
    try {
        const users = await index_1.default.User.findAll({ raw: true });
        return users;
    }
    catch (e) {
        throw e;
    }
};
// Lấy user theo ID
const getUserInfoById = async (userId) => {
    try {
        const user = await index_1.default.User.findOne({
            where: { id: userId },
            raw: true,
        });
        return user || {};
    }
    catch (e) {
        throw e;
    }
};
// Cập nhật user
const updateUser = async (data) => {
    try {
        const user = await index_1.default.User.findOne({ where: { id: data.id } });
        if (user) {
            if (data.firstName !== undefined)
                user.firstName = data.firstName;
            if (data.lastName !== undefined)
                user.lastName = data.lastName;
            if (data.address !== undefined)
                user.address = data.address;
            await user.save();
            const allUsers = await index_1.default.User.findAll({ raw: true });
            return allUsers;
        }
        else {
            return [];
        }
    }
    catch (e) {
        throw e;
    }
};
// Xóa user theo ID
const deleteUserById = async (userId) => {
    try {
        const user = await index_1.default.User.findOne({ where: { id: userId } });
        if (user)
            await user.destroy();
    }
    catch (e) {
        throw e;
    }
};
exports.default = {
    createNewUser,
    getAllUser,
    getUserInfoById,
    updateUser,
    deleteUserById,
};
