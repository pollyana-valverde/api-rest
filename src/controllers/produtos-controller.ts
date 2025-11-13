import { Request, Response } from 'express';
import { AppError } from '../utils/app-error';

import { z } from 'zod';

class ProdutosController {
    index(request: Request, response: Response) {
        const { name, price } = request.body;

        return response.status(200).json({ name, price });
    }

    create(request: Request, response: Response) {

        const produtoSchema = z.object({
            name: z.string().min(2).max(100),
            price: z.number().min(0)
        });

        const { name, price } = produtoSchema.parse(request.body);

        return response.status(201).json({ name, price, user_id: request.user_id });
    }
}

export { ProdutosController };