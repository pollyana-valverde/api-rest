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
            name: z
                .string({ required_error: "Name is required" })
                .min(6, { message: "Name must be 6 or more characters" })
                .trim(),
            price: z
                .number({ required_error: "Price is required" })
                .positive({ message: "Price must be a positive number" }),
        });

        const { name, price } = produtoSchema.parse(request.body);

        return response.status(201).json({ name, price, user_id: request.user_id });
    }
}

export { ProdutosController };