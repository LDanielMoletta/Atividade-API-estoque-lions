# 📦 Guardião do Almoxarifado

API REST de gerenciamento de estoque com autenticação JWT, controle de acesso por perfil, movimentações e relatórios.

## Tecnologias utilizadas

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- dotenv

## Estrutura do projeto

```
src/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── produtoController.js
│   ├── movimentacaoController.js
│   └── relatorioController.js
├── middlewares/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
├── models/
│   ├── User.js
│   ├── Produto.js
│   └── Movimentacao.js
├── repositories/
│   ├── userRepository.js
│   ├── produtoRepository.js
│   └── movimentacaoRepository.js
├── routes/
│   ├── authRoutes.js
│   ├── produtoRoutes.js
│   ├── movimentacaoRoutes.js
│   └── relatorioRoutes.js
└── app.js

server.js
.env.example
.gitignore
package.json
README.md
```

## Instalação

1. Clone o repositório

```bash
git clone <repo-url>
cd Atividade-API-estoque-lions
```

2. Instale as dependências

```bash
npm install
```

3. Crie o arquivo `.env`

```bash
copy .env.example .env
```

4. Preencha as variáveis de ambiente

```
PORT=3000
MONGO_URI=seu_mongodb_atlas_connection_string
JWT_SECRET=uma_chave_secreta
```

## Execução

```bash
npm run dev
```

ou

```bash
npm start
```

## Rotas disponíveis

### Autenticação

- `POST /auth/register`
- `POST /auth/login`

### Produtos

- `POST /produtos` - ADMIN
- `GET /produtos`
- `GET /produtos/:id`
- `PUT /produtos/:id` - ADMIN
- `DELETE /produtos/:id` - ADMIN

### Movimentações

- `POST /movimentacoes` - ADMIN

### Relatórios

- `GET /relatorios/saldo`
- `GET /relatorios/historico`

## Exemplo de uso

### Cadastro de usuário

```json
POST /auth/register
{
  "nome": "Administrador",
  "email": "admin@email.com",
  "senha": "123456",
  "perfil": "ADMIN"
}
```

### Login

```json
POST /auth/login
{
  "email": "admin@email.com",
  "senha": "123456"
}
```

### Criar produto

```json
POST /produtos
Authorization: Bearer {{token}}
{
  "nome": "Parafuso 5mm",
  "codigo": "PARA-005",
  "descricao": "Parafuso de aço inox",
  "preco": 1.5,
  "categoria": "Ferragens"
}
```

### Registrar movimentação de entrada

```json
POST /movimentacoes
Authorization: Bearer {{token}}
{
  "produtoId": "<produtoId>",
  "tipo": "ENTRADA",
  "quantidade": 10,
  "motivo": "Compra fornecedor"
}
```

### Registrar movimentação de saída

```json
POST /movimentacoes
Authorization: Bearer {{token}}
{
  "produtoId": "<produtoId>",
  "tipo": "SAIDA",
  "quantidade": 5,
  "motivo": "Venda"
}
```

### Consultar saldo atual

```http
GET /relatorios/saldo
Authorization: Bearer {{token}}
```

### Consultar histórico de movimentações

```http
GET /relatorios/historico
Authorization: Bearer {{token}}
```

## Coleção Postman

- Importe `Guardiao-do-Almoxarifado.postman_collection.json`
- Crie um ambiente com a variável `baseUrl` para `http://localhost:3000`
- Use `Authorization: Bearer {{token}}` nas requisições protegidas

## Observações

- A senha é armazenada com hash bcrypt.
- `saldoAtual` só é atualizado por movimentações.
- Movimentações de saída não permitem saldo negativo.
- Rotas administrativas exigem perfil `ADMIN`.

---

# 🔑 Perfis de Acesso

```mermaid
flowchart LR

ADMIN --> TOTAL[Acesso Total]

GERENTE --> ESTOQUE[Gerenciar Estoque]
GERENTE --> RELATORIOS[Gerar Relatórios]

OPERADOR --> MOVIMENTAR[Registrar Entradas e Saídas]
OPERADOR --> CONSULTAR[Consultar Estoque]
```

---

# 🚀 Tecnologias

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- BCrypt
- Express Validator
- Dotenv
- Swagger
- Jest
- Docker

---

# 📋 Funcionalidades

✅ Autenticação JWT  
✅ Controle de acesso por perfis (RBAC)  
✅ CRUD de Usuários  
✅ CRUD de Produtos  
✅ CRUD de Categorias  
✅ Controle de Entradas e Saídas  
✅ Auditoria de operações  
✅ Relatórios de estoque  
✅ API RESTful  
✅ Validação de dados  
✅ Tratamento global de erros  
✅ Documentação Swagger
