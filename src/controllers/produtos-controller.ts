import { Request, Response } from 'express';
import { AppError } from '../utils/app-error';

class ProdutosController {
    index(request: Request, response: Response) {
        const { name, price } = request.body;

        return response.status(200).json({ name, price });
    }
    
    create(request: Request, response: Response) {
        const { name, price } = request.body;

        // Simula uma validação simples
        if (!name || !price) {
            throw new AppError('Nome e preço são obrigatórios', 401);
        }

        return response.status(201).json({ name, price, user_id: request.user_id });
    }
}

export { ProdutosController };