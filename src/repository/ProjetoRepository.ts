// src/service/ProjetoService.ts
import { AppDataSource } from "../database/database";
import { ProjetoEntity } from "../entity/ProjetoEntity";
import { ILike } from "typeorm";
export const searchProjects = async (query: any) => {
    const {
      municipio,
      status,
      ano,
      termo,
      page = 0,
      size = 10,
      sort = "id,asc",
    } = query;

    const [sortField, sortOrder] = sort.split(",");

    const where: any = {};


    if (municipio) where.municipio = ILike(`%${municipio}%`);
    if (status) where.status = ILike(`%${status}%`);
    if (ano) where.ano = ano;
    if (termo) where.nome = ILike(`%${termo}%`);

    const [result, total] = await AppDataSource.getRepository(ProjetoEntity).findAndCount({
      where,
      order: { [sortField]: sortOrder.toUpperCase() === "DESC" ? "DESC" : "ASC" },
      skip: Number(page) * Number(size),
      take: Number(size),
    });

    return {
      content: result,
      totalElements: total,
      totalPages: Math.ceil(total / size),
      page: Number(page),
      size: Number(size),
    };
  }
