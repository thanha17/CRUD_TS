"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
class User extends sequelize_1.Model {
    static associate(models) {
        // define association here
    }
}
exports.default = (sequelize) => {
    User.init({
        id: {
            type: sequelize_1.DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false,
        },
        email: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        password: {
            type: sequelize_1.DataTypes.STRING,
            allowNull: false,
        },
        firstName: sequelize_1.DataTypes.STRING,
        lastName: sequelize_1.DataTypes.STRING,
        address: sequelize_1.DataTypes.STRING,
        phoneNumber: sequelize_1.DataTypes.STRING,
        gender: sequelize_1.DataTypes.BOOLEAN,
        image: sequelize_1.DataTypes.STRING,
        roleId: sequelize_1.DataTypes.STRING,
        positionId: sequelize_1.DataTypes.STRING,
    }, {
        sequelize,
        modelName: "User",
        tableName: "users",
    });
    return User;
};
