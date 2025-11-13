import { DataSource } from "typeorm";
import { ProjetoEntity } from "../entity/ProjetoEntity";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST_PROD || "projeto-db",
  port: parseInt(process.env.DB_PORT || "5432"),
  username: process.env.POSTGRES_USERNAME || "admin",
  password: process.env.POSTGRES_PASSWORD || "admin",
  database: process.env.POSTGRES_DB || "projetos",
  synchronize: false,
  logging: true,
  entities: [
    ProjetoEntity,
    __dirname + '/../**/*.entity.{js,ts}'
  ]
});