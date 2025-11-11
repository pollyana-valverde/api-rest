import { Router } from "express";
import myMiddleware from "../middlewares/my-middleware";

const produtosRoutes = Router();

produtosRoutes.get("/", (request, response) => {
    const { name, price } = request.body;

    return response.status(200).json({ name, price });
});

// Aplicação do middleware em uma rota específica
produtosRoutes.post("/", myMiddleware, (request, response) => {
    const { name, price } = request.body;

    return response.status(201).json({ name, price, user_id: request.user_id });
});

export { produtosRoutes };