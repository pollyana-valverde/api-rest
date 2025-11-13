# API REST com Node.js

Este é um projeto de uma API REST simples, desenvolvida como parte dos estudos de Node.js. A API permite realizar operações de CRUD (Create e Read) para um recurso específico (por exemplo, produtos).

## ✨ Funcionalidades

-   Criação de novos registros.
-   Listagem de todos os registros.

## 🛠️ Tecnologias Utilizadas

-   [Node.js](https://nodejs.org/en/)
-   [Express.js](https://expressjs.com/pt-br/)

## 📋 Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina as seguintes ferramentas:
-   [Node.js](https://nodejs.org/en/) (versão 18.x ou superior)
-   [Git](https://git-scm.com)
-   Um gerenciador de pacotes como [NPM](https://www.npmjs.com/) ou [Yarn](https://yarnpkg.com/)

## 🚀 Instalação e Execução

1.  Clone este repositório:
    ```bash
    git clone <URL_DO_REPOSITORIO>
    ```

2.  Acesse a pasta do projeto:
    ```bash
    cd api-rest
    ```

3.  Instale as dependências:
    ```bash
    npm install
    ```

4.  Inicie o servidor de desenvolvimento:
    ```bash
    npm run dev
    ```

O servidor será iniciado na porta `3333`. Você pode acessar em `http://localhost:3333`.

## Endpoints da API

A seguir estão os endpoints disponíveis na API.

| Método HTTP | Endpoint      | Descrição                      | Exemplo de Corpo (Body)              |
|-------------|---------------|--------------------------------|--------------------------------------|
| `POST`      | `/produtos`      | Cria um novo produto.          | `{ "name": "Teclado", "price": 1200}` |
| `GET`       | `/produtos`      | Lista todos os produtos.       | N/A                                  |

---

Feito com por **Pollyana Valverde** 