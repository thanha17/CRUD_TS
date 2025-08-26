import { Request, Response } from "express";
import db from "../models/index";
import CRUDService from "../services/CRUDService";

const getHomePage = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = await db.User.findAll();
    res.render("homepage.ejs", {
      data: JSON.stringify(data),
    });
  } catch (e) {
    console.error(e);
  }
};

const getAboutPage = (req: Request, res: Response): void => {
  res.render("test/about.ejs");
};

const getCRUD = (req: Request, res: Response): void => {
  res.render("crud.ejs");
};

const getFindAllCrud = async (req: Request, res: Response): Promise<void> => {
  const data = await CRUDService.getAllUser();
  console.log("data", data);
  res.render("users/findAllUser.ejs", {
    dataList: data,
  });
};

const postCRUD = async (req: Request, res: Response): Promise<void> => {
  const message = await CRUDService.createNewUser(req.body);
  console.log(req.body);
  console.log(message);
  res.send("Post crud to server!");
};

const getEditCrud = async (req: Request, res: Response): Promise<void> => {
  const userId = req.query.id as string | undefined;
  if (userId) {
    const userData = await CRUDService.getUserInfoById(userId);
    res.render("users/editUser.ejs", {
      data: userData,
    });
  } else {
    res.send("Không lấy được id");
  }
};

const putCRUD = async (req: Request, res: Response): Promise<void> => {
  const data = req.body;
  const allUsers = await CRUDService.updateUser(data);
  res.render("users/findAllUser.ejs", {
    dataList: allUsers,
  });
};

const deleteCRUD = async (req: Request, res: Response): Promise<void> => {
  const id = req.query.id as string | undefined;
  if (id) {
    await CRUDService.deleteUserById(id);
    res.send("Deleted!!!!!!!!!!");
  } else {
    res.send("Not find user");
  }
};

// Export chuẩn TypeScript
export default {
  getHomePage,
  getAboutPage,
  getCRUD,
  postCRUD,
  getFindAllCrud,
  getEditCrud,
  putCRUD,
  deleteCRUD,
};
