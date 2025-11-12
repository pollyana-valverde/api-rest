import { Router } from "express";
import myMiddleware from "../middlewares/my-middleware";
import { ProdutosController } from "../controllers/produtos-controller";

const produtosRoutes = Router();
const produtosController = new ProdutosController();

produtosRoutes.get("/", produtosController.index);

// Aplicação do middleware em uma rota específica
produtosRoutes.post("/", myMiddleware, produtosController.create);

export { produtosRoutes };