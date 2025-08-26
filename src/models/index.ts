import fs from "fs";
import path from "path";
import { Sequelize, DataTypes, Model, ModelCtor } from "sequelize";
import process from "process";
import type { UserAttributes } from "./user"; // chỉ type
import UserModel from "./user"; // class

const basename = path.basename(__filename);
const env = process.env.NODE_ENV || "development";
const config = require(__dirname + "/../config/config.json")[env];

interface DBType {
  User: ModelCtor<Model<UserAttributes>>;
  [key: string]: any; // cho các model load động
  sequelize: Sequelize;
  Sequelize: typeof Sequelize;
}

const db: Partial<DBType> = {};

let sequelize: Sequelize;
if (config.use_env_variable) {
  sequelize = new Sequelize(process.env[config.use_env_variable]!, config);
} else {
  sequelize = new Sequelize(config.database, config.username, config.password, config);
}

// Load all models dynamically
fs.readdirSync(__dirname)
  .filter((file) => {
    return file.indexOf(".") !== 0 && file !== basename && file.slice(-3) === ".ts";
  })
  .forEach((file) => {
    const modelImport = require(path.join(__dirname, file));
    const model = modelImport.default(sequelize, DataTypes) as ModelCtor<Model>;
    db[model.name] = model;
  });

// Call associate nếu có
Object.keys(db).forEach((modelName) => {
  const model = db[modelName];
  if (model && "associate" in model) {
    (model as any).associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db as DBType;
