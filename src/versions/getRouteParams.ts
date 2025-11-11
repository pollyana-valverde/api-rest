import express from 'express';
import { request } from 'http';

const PORT = 3333;

const app = express();

app.get("/produtos/:id", (request, response) => {
    const { id } = request.params;

    return response.send(`Produtos`);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});