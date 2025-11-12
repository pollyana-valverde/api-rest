import { Request, Response } from 'express';

class ProdutosController {
    index(request: Request, response: Response) {
        const { name, price } = request.body;

        return response.status(200).json({ name, price });
    }
    
    create(request: Request, response: Response) {
        const { name, price } = request.body;

        return response.status(201).json({ name, price, user_id: request.user_id });
    }
}

export { ProdutosController };