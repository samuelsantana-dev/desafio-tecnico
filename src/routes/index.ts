import { Router } from "express";
import { ProjetoController } from "../controller/ProjetoController";

const router = Router();
const projetoController = new ProjetoController();
// Adicione o swagger doc aqui como uma das formas de trabalhar a documentação da API mas temos diversas outras formas de documentar a API como por exemplo o uso do OpenAPI com arquivos YAML ou JSON separados mas adicionei aqui para simplicidade e pelo fato de ser um projeto pequeno e uma rota apenas, então optei por essa abordagem mas caso queira posso alterar para o uso de arquivos separados para a documentação da API.


/**
 * @swagger
 * /api/projetos/buscar:
 *   get:
 *     summary: Busca projetos com base em critérios de pesquisa
 *     description: Retorna uma lista de projetos que correspondem aos parâmetros de busca fornecidos
 *     tags:
 *       - Projetos
 *     parameters:
 *       - in: query
 *         name: termo
 *         schema:
 *           type: string
 *         description: Termo para busca nos campos do projeto
 *         required: false
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [ativo, inativo, pendente]
 *         description: Filtro por status do projeto
 *         required: false
 *       - in: query
 *         name: dataInicio
 *         schema:
 *           type: string
 *           format: date
 *         description: Data de início para filtro (YYYY-MM-DD)
 *         required: false
 *       - in: query
 *         name: dataFim
 *         schema:
 *           type: string
 *           format: date
 *         description: Data de fim para filtro (YYYY-MM-DD)
 *         required: false
 *       - in: query
 *         name: pagina
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Número da página para paginação
 *         required: false
 *       - in: query
 *         name: limite
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Número de itens por página
 *         required: false
 *     responses:
 *       200:
 *         description: Lista de projetos encontrados
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                         example: 1
 *                       nome:
 *                         type: string
 *                         example: "Projeto Exemplo"
 *                       descricao:
 *                         type: string
 *                         example: "Descrição do projeto"
 *                       status:
 *                         type: string
 *                         example: "ativo"
 *                       dataCriacao:
 *                         type: string
 *                         format: date-time
 *                         example: "2023-10-15T10:30:00Z"
 *                 paginacao:
 *                   type: object
 *                   properties:
 *                     pagina:
 *                       type: integer
 *                       example: 1
 *                     limite:
 *                       type: integer
 *                       example: 10
 *                     total:
 *                       type: integer
 *                       example: 25
 *                     totalPaginas:
 *                       type: integer
 *                       example: 3
 *       400:
 *         description: Parâmetros de busca inválidos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: "Parâmetros de busca inválidos"
 *                 errors:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       campo:
 *                         type: string
 *                         example: "dataInicio"
 *                       mensagem:
 *                         type: string
 *                         example: "Data inválida"
 *       500:
 *         description: Erro interno do servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: "Erro interno do servidor"
 */
router.get('/projetos/buscar', (req, res) => 
  projetoController.searchController(req, res)
);

export default router;