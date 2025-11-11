import express from 'express';
import { request } from 'http';

const PORT = 3333;

const app = express();

app.get("/produtos", (request, response) => {
    const { page, limit } = request.query;

    return response.send(`Produtos - Page: ${page}, Limit: ${limit}`);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});