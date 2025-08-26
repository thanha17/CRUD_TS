"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const sequelize = new sequelize_1.Sequelize("node_fulltask", "root", "1234", {
    host: "localhost",
    dialect: "mysql",
    logging: false,
});
const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log("Connection has been established successfully.");
    }
    catch (error) {
        // TypeScript yêu cầu chỉ rõ kiểu error
        if (error instanceof Error) {
            console.error("Unable to connect to the database:", error.message);
        }
        else {
            console.error("Unexpected error:", error);
        }
    }
};
exports.default = connectDB;
