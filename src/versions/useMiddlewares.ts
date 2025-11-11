import express from 'express';
import myMiddleware from '../middlewares/my-middleware';

const PORT = 3333;

const app = express();
app.use(express.json());

// Aplicação do middleware globalmente
// app.use(myMiddleware);

app.get("/produtos", (request, response) => {
    const { name, price } = request.body;

    return response.status(200).json({ name, price });
});

// Aplicação do middleware em uma rota específica
app.post("/produtos", myMiddleware, (request, response) => {
    const { name, price } = request.body;

    return response.status(201).json({ name, price, user_id: request.user_id });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});