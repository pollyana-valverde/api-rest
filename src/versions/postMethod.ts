import express from 'express';
import { request } from 'http';

const PORT = 3333;

const app = express();
app.use(express.json());

app.post("/produtos", (request, response) => {
    const { name, price } = request.body;

    // Retorna em texto simples
    // return response.send(`Produto criado: ${name} - Preço: ${price}`);

    // Retorna em JSON
    return response.status(201).json({ name, price });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});