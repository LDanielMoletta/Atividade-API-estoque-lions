# 📦 Guardião do Almoxarifado

Sistema de Controle de Estoque com Autenticação JWT, Controle de Acesso por Perfis e Auditoria.

---

# 🏗️ Arquitetura Geral

```mermaid
flowchart LR

A[Frontend] --> B[API REST Node.js + Express]
B --> C[Middleware JWT]
C --> D[Controllers]
D --> E[Services]
E --> F[Repositories]
F --> G[(MongoDB)]

C --> H[Controle de Permissões]

H --> I[ADMIN]
H --> J[GERENTE]
H --> K[OPERADOR]

D --> L[Sistema de Auditoria]
L --> G
```

---

# 🔐 Fluxo de Autenticação

```mermaid
sequenceDiagram

participant U as Usuário
participant API as API
participant DB as MongoDB

U->>API: Login (email/senha)
API->>DB: Buscar usuário
DB-->>API: Dados do usuário

API->>API: Validar senha
API->>API: Gerar JWT

API-->>U: Token JWT

U->>API: Requisição protegida
API->>API: Validar JWT
API->>API: Verificar Perfil

API-->>U: Resposta autorizada
```

---

# 👥 Casos de Uso

```mermaid
flowchart LR

ADMIN[Administrador]
GERENTE[Gerente]
OPERADOR[Operador]

UC1[Gerenciar Usuários]
UC2[Gerenciar Perfis]
UC3[Gerenciar Produtos]
UC4[Gerenciar Categorias]
UC5[Registrar Entradas]
UC6[Registrar Saídas]
UC7[Consultar Estoque]
UC8[Gerar Relatórios]
UC9[Visualizar Auditoria]

ADMIN --> UC1
ADMIN --> UC2
ADMIN --> UC3
ADMIN --> UC4
ADMIN --> UC5
ADMIN --> UC6
ADMIN --> UC7
ADMIN --> UC8
ADMIN --> UC9

GERENTE --> UC3
GERENTE --> UC4
GERENTE --> UC5
GERENTE --> UC6
GERENTE --> UC7
GERENTE --> UC8

OPERADOR --> UC5
OPERADOR --> UC6
OPERADOR --> UC7
```

---

# 📚 Diagrama de Classes

```mermaid
classDiagram

class Usuario {
    +String id
    +String nome
    +String email
    +String senhaHash
    +String perfil
    +Boolean ativo
    +Date createdAt
    +Date updatedAt
}

class Categoria {
    +String id
    +String nome
    +String descricao
}

class Produto {
    +String id
    +String codigo
    +String nome
    +String descricao
    +Number quantidade
    +Number estoqueMinimo
    +String unidade
    +Boolean ativo
}

class Movimentacao {
    +String id
    +String tipo
    +Number quantidade
    +String observacao
    +Date data
}

class Auditoria {
    +String id
    +String acao
    +String entidade
    +String entidadeId
    +Date data
}

Categoria "1" --> "*" Produto
Produto "1" --> "*" Movimentacao
Usuario "1" --> "*" Movimentacao
Usuario "1" --> "*" Auditoria
```

---

# 🗄️ Modelo de Banco de Dados (ERD)

```mermaid
erDiagram

USUARIOS {
    string id PK
    string nome
    string email
    string senhaHash
    string perfil
    boolean ativo
}

CATEGORIAS {
    string id PK
    string nome
    string descricao
}

PRODUTOS {
    string id PK
    string codigo
    string nome
    string descricao
    number quantidade
    number estoqueMinimo
    string unidade
    string categoriaId FK
}

MOVIMENTACOES {
    string id PK
    string tipo
    number quantidade
    date data
    string usuarioId FK
    string produtoId FK
}

AUDITORIAS {
    string id PK
    string acao
    string entidade
    string entidadeId
    date data
    string usuarioId FK
}

CATEGORIAS ||--o{ PRODUTOS : possui
PRODUTOS ||--o{ MOVIMENTACOES : gera
USUARIOS ||--o{ MOVIMENTACOES : realiza
USUARIOS ||--o{ AUDITORIAS : registra
```

---

# 📦 Fluxo de Movimentação de Estoque

```mermaid
flowchart TD

A[Solicitação de Movimentação] --> B{Tipo}

B -->|Entrada| C[Validar Produto]
C --> D[Atualizar Quantidade]
D --> E[Registrar Movimentação]
E --> F[Registrar Auditoria]
F --> G[Fim]

B -->|Saída| H[Verificar Estoque]

H --> I{Quantidade Disponível?}

I -->|Não| J[Retornar Erro]

I -->|Sim| K[Atualizar Estoque]
K --> L[Registrar Movimentação]
L --> M[Registrar Auditoria]
M --> G
```

---

# 🏛️ Estrutura da Aplicação

```mermaid
flowchart TD

src --> controllers
src --> services
src --> repositories
src --> models
src --> routes
src --> middlewares
src --> validators
src --> utils
src --> config

controllers --> services
services --> repositories
repositories --> models
models --> mongodb[(MongoDB)]
```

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
