import express, { Express } from "express";
import homeController from "../controllers/homeController";

const router = express.Router();

// Thêm type cho app là Express
const initWebRoutes = (app: Express): void => {
  // Cách 1: Định nghĩa route trực tiếp
  // router.get('/', (req, res) => {
  //     return res.send('Hello World');
  // });

  // Cách 2: Gọi hàm từ controller
  router.get("/home", homeController.getHomePage);
  router.get("/about", homeController.getAboutPage);
  router.get("/crud", homeController.getCRUD);
  router.post("/post-crud", homeController.postCRUD);
  router.get("/get-crud", homeController.getFindAllCrud);
  router.get("/edit-crud", homeController.getEditCrud);
  router.post("/put-crud", homeController.putCRUD);
  router.get("/delete-crud", homeController.deleteCRUD);

  app.use("/", router);
};

export default initWebRoutes;
