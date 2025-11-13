import "reflect-metadata";
import { searchProjects } from "../repository/ProjetoRepository";
import { AppDataSource } from "../database/database";
import { ProjetoEntity } from "../entity/ProjetoEntity";
import { jest } from "@jest/globals";


jest.mock("typeorm", () => ({
  ILike: jest.fn((arg: string) => arg),
  Entity: () => () => {}, 
  PrimaryGeneratedColumn: () => () => {},
  Column: () => () => {},
}));


jest.mock("../database/database", () => ({
  AppDataSource: {
    getRepository: jest.fn(),
  },
}));

describe("searchProjects", () => {
  const mockFindAndCount = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (AppDataSource.getRepository as jest.Mock).mockReturnValue({
      findAndCount: mockFindAndCount,
    });
  });

  it("deve buscar projetos com filtros aplicados", async () => {
    mockFindAndCount.mockResolvedValueOnce([
      [{ id: 1, nome: "Projeto A", municipio: "São Paulo" }],
      1,
    ]);

    const query = {
      municipio: "São Paulo",
      status: "Ativo",
      ano: 2025,
      termo: "Projeto",
      page: 0,
      size: 10,
      sort: "id,asc",
    };

    const result = await searchProjects(query);

    expect(AppDataSource.getRepository).toHaveBeenCalledWith(ProjetoEntity);
    expect(mockFindAndCount).toHaveBeenCalledWith({
      where: {
        municipio: "%São Paulo%",
        status: "%Ativo%",
        ano: 2025,
        nome: "%Projeto%",
      },
      order: { id: "ASC" },
      skip: 0,
      take: 10,
    });

    expect(result).toEqual({
      content: [{ id: 1, nome: "Projeto A", municipio: "São Paulo" }],
      totalElements: 1,
      totalPages: 1,
      page: 0,
      size: 10,
    });
  });

  it("deve retornar vazio se não encontrar resultados", async () => {
    mockFindAndCount.mockResolvedValueOnce([[], 0]);

    const result = await searchProjects({});

    expect(result).toEqual({
      content: [],
      totalElements: 0,
      totalPages: 0,
      page: 0,
      size: 10,
    });
  });

  it("deve aplicar ordenação descendente quando sort for 'id,desc'", async () => {
    mockFindAndCount.mockResolvedValueOnce([
      [{ id: 2, nome: "Projeto B" }],
      1,
    ]);

    const query = { sort: "id,desc" };
    const result = await searchProjects(query);

    expect(mockFindAndCount).toHaveBeenCalledWith(
      expect.objectContaining({
        order: { id: "DESC" },
      })
    );

    expect(result.totalElements).toBe(1);
  });
});
