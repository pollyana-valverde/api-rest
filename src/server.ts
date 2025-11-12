import express, {Request, Response, NextFunction} from 'express';
import { routes } from './routes';

const PORT = 3333;

const app = express();

app.use(express.json());

app.use(routes)

app.use((error: any, request: Request, response: Response, _: NextFunction) => {
    return response.status(500).json({
        message: error.message || 'Internal Server Error'
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});