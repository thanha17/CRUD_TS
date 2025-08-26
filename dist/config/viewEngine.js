"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
// Thêm type cho app là Express
const configViewEngine = (app) => {
    // Thiết lập thư mục tĩnh chứa images, css,...
    app.use(express_1.default.static("./src/public"));
    // Thiết lập view engine
    app.set("view engine", "ejs");
    // Thiết lập thư mục chứa views
    app.set("views", "./src/views");
};
// Xuất mặc định để import trong TS
exports.default = configViewEngine;
