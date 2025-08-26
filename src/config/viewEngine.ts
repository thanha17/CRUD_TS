import express, { Express } from "express";

// Thêm type cho app là Express
const configViewEngine = (app: Express): void => {
  // Thiết lập thư mục tĩnh chứa images, css,...
  app.use(express.static("./src/public"));

  // Thiết lập view engine
  app.set("view engine", "ejs");

  // Thiết lập thư mục chứa views
  app.set("views", "./src/views");
};

// Xuất mặc định để import trong TS
export default configViewEngine;
