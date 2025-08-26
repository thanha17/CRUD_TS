import express, { Express } from "express";
import bodyParser from "body-parser";
import viewEngine from "./config/viewEngine";
import initWebRoutes from "./route/web";
import connectDB from "./config/configdb";
import dotenv from "dotenv";

// Load env variables
dotenv.config();

const app: Express = express();

// Config app
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Setup view engine
viewEngine(app);

// Setup routes
initWebRoutes(app);

// Connect database
connectDB();

// Port
const port: number = process.env.PORT ? parseInt(process.env.PORT) : 6969;

app.listen(port, () => {
  console.log(`Backend Nodejs is running on port: ${port}`);
});
