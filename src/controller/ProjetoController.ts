import { Request, Response } from "express";
import { searchProjects } from "../repository/ProjetoRepository";

export class ProjetoController {
  async searchController(req: Request, res: Response) {
    try {
      const result = await searchProjects(req.query);
      return res.status(200).json(result);
    } catch (error) {
      console.error("Erro ao buscar projetos:", error);
      return res.status(500).json({ message: "Erro interno do servidor" });
    }
  }
}
