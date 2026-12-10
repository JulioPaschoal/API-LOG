<h1 align="center">📦 Log — API de Entregas de Encomendas</h1>

<p align="center">
  API REST para gerenciar entregas de encomendas, com cadastro de usuários e histórico de movimentações.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma" />
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white" alt="Zod" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
</p>

<p align="center">
  <a href="#-sobre">Sobre</a> •
  <a href="#-o-que-já-foi-feito">Progresso</a> •
  <a href="#-tecnologias">Tecnologias</a> •
  <a href="#-banco-de-dados">Banco de dados</a> •
  <a href="#-como-rodar">Como rodar</a> •
  <a href="#-rotas">Rotas</a> •
  <a href="#-estrutura">Estrutura</a>
</p>

---

## 💡 Sobre

O **Log** é uma API para controle de entregas de encomendas. Ela tem dois perfis de usuário:

- 👤 **Cliente** (`customer`): acompanha as próprias entregas;
- 🧑‍💼 **Vendedor** (`sale`): cria e atualiza as entregas.

Cada entrega passa pelas etapas **em processamento → enviada → entregue** e guarda um histórico (log) de todas as movimentações.

> 🚧 Projeto em desenvolvimento.

---

## ✅ O que já foi feito

- [x] **Tratamento de erros** com a classe `AppError` e um middleware global que responde:
    - erros previstos (`AppError`) com o status definido;
    - erros de validação do Zod com status `400` e os detalhes de cada campo;
    - qualquer outro erro com status `500`.
- [x] **Rota de usuários** (`POST /users`) com **validação dos dados com Zod**.
- [x] **Configuração do Prisma** com PostgreSQL rodando no Docker.
- [x] **Criação das tabelas** `users`, `deliveries` e `delivery_logs` via migration.
- [x] **Cadastro de usuários** com:
    - bloqueio de e-mail duplicado;
    - **senha criptografada com bcrypt** (nunca é salva em texto puro);
    - resposta sem o campo de senha.
- [x] **Login com JWT** (`POST /sessions`):
    - valida e-mail e senha com Zod;
    - compara a senha com o hash usando bcrypt;
    - devolve um token assinado com o `id` do usuário (`sub`) e o perfil (`role`), e os dados do usuário (sem a senha) no campo `user`.
- [x] **Validação das variáveis de ambiente** com Zod: o app não sobe se faltar alguma.
- [x] **Middleware de autenticação** (`ensureAuthenticated`):
    - lê o token do cabeçalho `Authorization: Bearer <token>`;
    - responde `401` se o token não for enviado ou for inválido/expirado;
    - guarda o `id` e o `role` do usuário em `req.user` (tipado em `src/types/express.d.ts`).
- [x] **Middleware de autorização por perfil** (`verifyUserAuthorization`):
    - recebe a lista de perfis permitidos, ex.: `verifyUserAuthorization(["sale"])`;
    - responde `401` se o `role` do usuário não estiver na lista.
- [x] **Rota de entregas protegida** (`POST /deliveries`), só para vendedores (`sale`), ainda só com o esqueleto.
- [x] **Padronização do código**:
    - **ESLint** (com ordenação automática de imports) e **Prettier**;
    - **Husky + lint-staged**: roda lint e formatação nos arquivos alterados antes de cada commit;
    - **commitlint**: exige mensagens no padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/).

### 🔜 Próximos passos

- [ ] Criação e listagem de entregas
- [ ] Atualização do status da entrega
- [ ] Registro e consulta do histórico (logs)
- [ ] Testes automatizados

---

## 🛠 Tecnologias

| Tecnologia               | Para que serve                                                             |
| ------------------------ | -------------------------------------------------------------------------- |
| **Node.js + TypeScript** | Base do projeto, com tipagem estática                                      |
| **Express 5**            | Servidor HTTP e rotas (erros em rotas `async` chegam direto no middleware) |
| **Prisma**               | ORM: modelagem, migrations e acesso ao banco                               |
| **PostgreSQL**           | Banco de dados relacional                                                  |
| **Docker Compose**       | Sobe o PostgreSQL localmente                                               |
| **Zod**                  | Validação dos dados recebidos                                              |
| **bcrypt**               | Hash das senhas                                                            |
| **jsonwebtoken**         | Geração dos tokens JWT de autenticação                                     |
| **tsx**                  | Executa o TypeScript em modo _watch_ no desenvolvimento                    |
| **ESLint + Prettier**    | Padrão de código e formatação automática                                   |
| **Husky + lint-staged**  | Git hooks: lint/formatação antes do commit                                 |
| **commitlint**           | Valida as mensagens de commit (Conventional Commits)                       |

---

## 🗄 Banco de dados

```mermaid
erDiagram
    USERS ||--o{ DELIVERIES : "possui"
    DELIVERIES ||--o{ DELIVERY_LOGS : "tem histórico"

    USERS {
        uuid id PK
        string name
        string email UK
        string password "hash bcrypt"
        enum role "customer | sale"
        datetime created_at
        datetime updated_at
    }

    DELIVERIES {
        uuid id PK
        uuid user_id FK
        string destination
        enum status "processing | shipped | delivered"
        datetime created_at
        datetime updated_at
    }

    DELIVERY_LOGS {
        uuid id PK
        uuid delivery_id FK
        string description
        datetime created_at
        datetime updated_at
    }
```

- Um **usuário** pode ter várias **entregas**.
- Uma **entrega** pode ter vários **registros de histórico**.

---

## 🚀 Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/)
- [Docker](https://www.docker.com/) e Docker Compose

### Passo a passo

```bash
# 1. Clone o repositório e entre na pasta
git clone <url-do-repositorio>
cd log

# 2. Instale as dependências
pnpm install

# 3. Crie o arquivo .env a partir do exemplo
cp .env-example .env

# 4. Suba o banco PostgreSQL
docker compose up -d

# 5. Rode as migrations e gere o Prisma Client
pnpm prisma migrate dev

# 6. Inicie o servidor em modo desenvolvimento
pnpm dev
```

O servidor sobe em `http://localhost:3333` (ou na porta definida em `PORT`).

### Scripts

| Comando             | O que faz                                  |
| ------------------- | ------------------------------------------ |
| `pnpm dev`          | Sobe o servidor em modo _watch_            |
| `pnpm lint`         | Analisa o código com ESLint                |
| `pnpm lint:fix`     | Corrige automaticamente o que for possível |
| `pnpm format`       | Formata o projeto com Prettier             |
| `pnpm format:check` | Verifica se o projeto está formatado       |

> Os hooks do Husky são instalados no `pnpm install` (script `prepare`). Mensagens de commit devem seguir o padrão `tipo: descrição`, ex.: `feat: adiciona listagem de entregas`.

### Variáveis de ambiente

| Variável         | Descrição                                                        | Exemplo                                                           |
| ---------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------- |
| `PORT`           | Porta do servidor                                                | `3333`                                                            |
| `DATABASE_URL`   | Conexão com o PostgreSQL                                         | `postgresql://postgres:postgres@localhost:5432/log?schema=public` |
| `JWT_SECRET`     | Segredo para assinar os tokens (gere com `openssl rand -hex 32`) | `troque-por-um-segredo-forte`                                     |
| `JWT_EXPIRES_IN` | Validade do token                                                | `1d` (ou `15m`, `1h`, `7d`)                                       |

---

## 📡 Rotas

### `POST /users` — Cadastrar usuário

**Corpo da requisição:**

```json
{
    "name": "Julio Paschoal",
    "email": "julio@email.com",
    "password": "123456"
}
```

| Campo      | Regra                                             |
| ---------- | ------------------------------------------------- |
| `name`     | obrigatório, mínimo de 3 caracteres               |
| `email`    | obrigatório, e-mail válido e ainda não cadastrado |
| `password` | obrigatório, mínimo de 6 caracteres               |

**Respostas:**

<details>
<summary>✅ <code>201 Created</code> — usuário criado</summary>

```json
{
    "id": "b3f1c2e4-5a6d-4c7b-8e9f-0a1b2c3d4e5f",
    "name": "Julio Paschoal",
    "email": "julio@email.com",
    "role": "customer",
    "createdAt": "2026-12-06T21:53:44.000Z",
    "updatedAt": null
}
```

</details>

<details>
<summary>⚠️ <code>400 Bad Request</code> — e-mail já cadastrado</summary>

```json
{
    "message": "Email já cadastrado"
}
```

</details>

<details>
<summary>⚠️ <code>400 Bad Request</code> — dados inválidos</summary>

```json
{
    "message": "Validation error",
    "issues": {
        "_errors": [],
        "password": {
            "_errors": ["A senha deve ter pelo menos 6 caracteres"]
        }
    }
}
```

</details>

### `POST /sessions` — Fazer login

**Corpo da requisição:**

```json
{
    "email": "julio@email.com",
    "password": "123456"
}
```

| Campo      | Regra                               |
| ---------- | ----------------------------------- |
| `email`    | obrigatório, e-mail válido          |
| `password` | obrigatório, mínimo de 6 caracteres |

**Respostas:**

<details>
<summary>✅ <code>200 OK</code> — login realizado</summary>

```json
{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
        "id": "b3f1c2e4-5a6d-4c7b-8e9f-0a1b2c3d4e5f",
        "name": "Julio Paschoal",
        "email": "julio@email.com",
        "role": "customer",
        "createdAt": "2026-12-06T21:53:44.000Z",
        "updatedAt": null
    }
}
```

O token carrega o `id` do usuário no campo `sub` e o perfil em `role`. Envie-o nas próximas requisições no cabeçalho:

```
Authorization: Bearer <token>
```

</details>

<details>
<summary>⚠️ <code>401 Unauthorized</code> — e-mail ou senha incorretos</summary>

```json
{
    "message": "E-mail ou senha incorretos"
}
```

</details>

### `POST /deliveries` — Criar entrega 🔒

> Rota protegida: exige o cabeçalho `Authorization: Bearer <token>` e um usuário com perfil **`sale`** (vendedor). Por enquanto só confirma que a autenticação e a autorização funcionaram.

**Respostas:**

<details>
<summary>✅ <code>200 OK</code> — token válido</summary>

```json
{
    "message": "ok"
}
```

</details>

<details>
<summary>⚠️ <code>401 Unauthorized</code> — token ausente</summary>

```json
{
    "message": "Token não informado"
}
```

</details>

<details>
<summary>⚠️ <code>401 Unauthorized</code> — token inválido ou expirado</summary>

```json
{
    "message": "Token inválido"
}
```

</details>

<details>
<summary>⚠️ <code>401 Unauthorized</code> — usuário sem perfil <code>sale</code></summary>

```json
{
    "message": "Não autorizado"
}
```

</details>

---

## 📁 Estrutura

```
log/
├── prisma/
│   ├── migrations/          # Histórico de migrations do banco
│   └── schema.prisma        # Modelos, enums e relacionamentos
├── src/
│   ├── configs/
│   │   └── auth.ts               # Configuração do JWT (segredo e validade)
│   ├── controllers/
│   │   ├── deliveries-controller.ts # Regras das entregas
│   │   ├── sessions-controller.ts # Login e geração do token
│   │   └── users-controller.ts   # Regras do cadastro de usuários
│   ├── database/
│   │   └── prisma.ts             # Instância única do Prisma Client
│   ├── env/
│   │   └── env.ts                # Validação das variáveis de ambiente
│   ├── middlewares/
│   │   ├── ensure-authenticated.ts # Verifica o token JWT
│   │   ├── erro-handling.ts      # Tratamento global de erros
│   │   └── verifyUserAuthorization.ts # Libera a rota só para certos perfis
│   ├── routes/
│   │   ├── deliveries-routes.ts  # Rotas de /deliveries (protegidas)
│   │   ├── index.ts              # Junta todas as rotas
│   │   ├── sessions-routes.ts    # Rotas de /sessions
│   │   └── users-routes.ts       # Rotas de /users
│   ├── types/
│   │   └── express.d.ts          # Adiciona req.user ao tipo do Express
│   ├── utils/
│   │   └── AppError.ts           # Classe de erro da aplicação
│   ├── app.ts                    # Configuração do Express
│   └── server.ts                 # Liga o servidor
├── .husky/                  # Git hooks (pre-commit e commit-msg)
├── commitlint.config.js     # Regras das mensagens de commit
├── docker-compose.yml       # PostgreSQL para desenvolvimento
├── eslint.config.js         # Regras do ESLint
├── .prettierrc.json         # Regras do Prettier
├── prisma.config.ts         # Configuração do Prisma
└── .env-example             # Modelo das variáveis de ambiente
```

---

<p align="center">
  Feito com 💜 por <strong>Julio Paschoal</strong>
</p>
