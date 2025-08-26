import { Sequelize } from "sequelize";

const sequelize = new Sequelize("node_fulltask", "root", "1234", {
  host: "localhost",
  dialect: "mysql",
  logging: false,
});

const connectDB = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    // TypeScript yêu cầu chỉ rõ kiểu error
    if (error instanceof Error) {
      console.error("Unable to connect to the database:", error.message);
    } else {
      console.error("Unexpected error:", error);
    }
  }
};

export default connectDB;

