import express, {Request, Response, NextFunction} from 'express';
import { ZodError } from 'zod';

import { routes } from './routes';
import { AppError } from './utils/app-error';

const PORT = 3333;

const app = express();

app.use(express.json());

app.use(routes)

// Middleware de tratamento de erros
app.use((error: any, request: Request, response: Response, _: NextFunction) => {

    // Verifica se o erro é uma instância de AppError
    if (error instanceof AppError) {
        return response.status(error.statusCode).json({
            message: error.message
        });
    }

    // Verifica se o erro é uma instância de ZodError
    if (error instanceof ZodError) {
        return response.status(400).json({
            message: 'Validation error',
            errors: error.format()
        });
    }

    return response.status(500).json({
        message: error.message || 'Internal Server Error'
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});