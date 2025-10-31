# API de Gerenciamento para Restaurante

Esta é uma API RESTful desenvolvida em Node.js para gerenciar as operações de um restaurante, incluindo o cadastro de produtos, mesas, sessões de atendimento e pedidos.

## ✨ Funcionalidades

- **Gerenciamento de Produtos**: CRUD completo para os produtos do cardápio.
- **Gerenciamento de Mesas**: Listagem das mesas do estabelecimento.
- **Controle de Sessões**: Abertura e fechamento de sessões de atendimento para cada mesa.
- **Registro de Pedidos**: Criação de pedidos associados a uma sessão de mesa.
- **Consulta de Pedidos**: Listagem de todos os pedidos de uma sessão e cálculo do valor total.

## 🚀 Tecnologias Utilizadas

Este projeto foi construído com as seguintes tecnologias:

- **Node.js**: Ambiente de execução JavaScript no servidor.
- **TypeScript**: Superset do JavaScript que adiciona tipagem estática.
- **Express**: Framework web para criar a API e gerenciar as rotas.
- **Knex.js**: Query Builder SQL para interagir com o banco de dados.
- **SQLite3**: Banco de dados SQL leve e baseado em arquivo, usado para desenvolvimento.
- **Zod**: Biblioteca para validação de esquemas e dados.
- **tsx**: Ferramenta para executar arquivos TypeScript diretamente sem compilação prévia.

## 📂 Estrutura de Pastas

A estrutura de pastas sugerida para organizar o projeto de forma clara e escalável é a seguinte:

```
api-restaurante/
├── src/
│   ├── database/
│   │   ├── migrations/         # Arquivos de migração do Knex para o schema do banco
│   │   └── knex.ts             # Configuração da conexão do Knex
│   ├── routes/
│   │   ├── products.ts         # Rotas para o recurso de produtos
│   │   ├── tables.ts           # Rotas para o recurso de mesas
│   │   ├── sessions.ts         # Rotas para as sessões das mesas
│   │   └── orders.ts           # Rotas para os pedidos
│   ├── app.ts                  # Configuração principal do Express (middlewares, rotas)
│   └── server.ts               # Arquivo de inicialização do servidor HTTP
├── .gitignore
├── package.json
├── README.md
└── tsconfig.json
```

## 📋 Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina:
- [Node.js](https://nodejs.org/en/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/) ou [Yarn](https://yarnpkg.com/)

## ⚙️ Instalação e Execução

Siga os passos abaixo para configurar e rodar o projeto localmente:

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/EvelynnBR/api-restaurante
   cd api-restaurante
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Execute as migrações do banco de dados:**
   O Knex.js é usado para gerenciar o schema do banco de dados. O comando abaixo criará as tabelas necessárias.
   ```bash
   npm run knex -- migrate:latest
   ```

4. **Inicie o servidor de desenvolvimento:**
   Este comando iniciará o servidor em modo de observação, reiniciando automaticamente a cada alteração no código.
   ```bash
   npm run dev
   ```

O servidor estará rodando em `http://localhost:3333`.

## 📖 Endpoints da API

A seguir estão detalhados todos os endpoints disponíveis na API, agrupados por recurso.

---

### Produtos (`/products`)

#### `GET /products`
- **Descrição**: Lista todos os produtos cadastrados.
- **Resposta de Sucesso (200)**:
  ```json
  [
    {
      "id": 1,
      "name": "Hambúrguer",
      "price": 23.00
    },
    {
      "id": 2,
      "name": "Pizza de Calabresa",
      "price": 45.50
    }
  ]
  ```

#### `POST /products`
- **Descrição**: Cria um novo produto.
- **Corpo da Requisição**:
  ```json
  {
    "name": "Hambúrguer",
    "price": 23
  }
  ```
- **Resposta de Sucesso (201)**: Corpo vazio.

#### `PUT /products/:id`
- **Descrição**: Atualiza os dados de um produto existente.
- **Parâmetros de URL**: `id` (ID do produto).
- **Corpo da Requisição**:
  ```json
  {
    "name": "Lasanha tamanho médio",
    "price": 100
  }
  ```
- **Resposta de Sucesso (204)**: Corpo vazio.

#### `DELETE /products/:id`
- **Descrição**: Remove um produto.
- **Parâmetros de URL**: `id` (ID do produto).
- **Resposta de Sucesso (204)**: Corpo vazio.

---

### Mesas (`/tables`)

#### `GET /tables`
- **Descrição**: Lista todas as mesas do restaurante.
- **Resposta de Sucesso (200)**:
  ```json
  [
    { "id": 1, "number": 1 },
    { "id": 2, "number": 2 }
  ]
  ```

---

### Sessões de Mesa (`/tables-sessions`)

#### `GET /tables-sessions`
- **Descrição**: Lista todas as sessões de mesa ativas.
- **Resposta de Sucesso (200)**:
  ```json
  [
    {
      "id": 1,
      "table_id": 1,
      "created_at": "2024-07-25 10:00:00"
    }
  ]
  ```

#### `POST /tables-sessions`
- **Descrição**: Abre uma nova sessão para uma mesa.
- **Corpo da Requisição**:
  ```json
  {
    "table_id": 1
  }
  ```
- **Resposta de Sucesso (201)**: Corpo vazio.

#### `PUT /tables-sessions/:id`
- **Descrição**: Fecha uma sessão de mesa existente.
- **Parâmetros de URL**: `id` (ID da sessão).
- **Resposta de Sucesso (204)**: Corpo vazio.

---

### Pedidos (`/orders`)

#### `POST /orders`
- **Descrição**: Cria um novo pedido para uma sessão de mesa.
- **Corpo da Requisição**:
  ```json
  {
    "table_session_id": 1,
    "product_id": 8,
    "quantity": 3
  }
  ```
- **Resposta de Sucesso (201)**: Corpo vazio.

#### `GET /orders/table-session/:sessionId`
- **Descrição**: Lista todos os pedidos de uma sessão específica.
- **Parâmetros de URL**: `sessionId` (ID da sessão).
- **Resposta de Sucesso (200)**:
  ```json
  [
    {
      "id": 1,
      "quantity": 3,
      "product_name": "Hambúrguer",
      "unit_price": 23.00,
      "total_price": 69.00
    }
  ]
  ```

#### `GET /orders/table-session/:sessionId/total`
- **Descrição**: Calcula e retorna o valor total de todos os pedidos de uma sessão.
- **Parâmetros de URL**: `sessionId` (ID da sessão).
- **Resposta de Sucesso (200)**:
  ```json
  {
    "total": 150.75
  }
  ```

---

## 📝 Licença

Este projeto está sob a licença ISC.

Feito com ❤️ por Evelyn Bezerra.
