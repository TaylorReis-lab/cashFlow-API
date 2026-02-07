# 💎 CASHFLOW API v2.0

**Criado a partir da API do Finexa**
Essa api é uma versão melhorada do meu antigo projeto Finexa

**Sistema Profissional de Controle Financeiro**  
API REST com arquitetura MVC, autenticação JWT e persistência de dados.

---

## 📂 Arquitetura do Projeto

```
api/
├── src/
│   ├── server.js                 # Servidor principal
│   ├── routes/                   # Definição de rotas
│   │   ├── auth.routes.js       # Rotas de autenticação
│   │   ├── entries.routes.js    # Rotas de lançamentos
│   │   └── user.routes.js       # Rotas de usuário
│   ├── controllers/              # Controladores (lógica de requisição)
│   │   ├── auth.controller.js
│   │   ├── entries.controller.js
│   │   └── user.controller.js
│   ├── services/                 # Serviços (lógica de negócio)
│   │   ├── auth.service.js
│   │   ├── entries.service.js
│   │   └── user.service.js
│   ├── models/                   # Modelos (acesso a dados)
│   │   ├── user.model.js
│   │   └── entry.model.js
│   ├── middlewares/              # Middlewares
│   │   └── auth.middleware.js
│   └── validators/               # Validadores
│       └── entry.validator.js
├── data/                         # Dados persistidos (criado automaticamente)
│   ├── users.json
│   └── entries.json
├── package.json
├── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## 🚀 Como Rodar

### Desenvolvimento Local

```bash
cd api
npm install
npm start
```

A API estará disponível em: **http://localhost:3000**

### Com Docker

```bash
cd api
docker-compose up --build -d
```

**Ver logs:**
```bash
docker-compose logs -f
```

**Parar:**
```bash
docker-compose down
```

---

## 🔐 Autenticação

Todas as rotas (exceto `/api/health`, `/api/auth/login` e `/api/auth/register`) exigem autenticação via **JWT**.

**Header obrigatório:**
```
Authorization: Bearer <seu_token>
```

**Credenciais padrão:**
- Usuário: `admin`
- Senha: `admin123`

---

## 📋 Endpoints da API

### Públicos (sem autenticação)

| Método | Rota                | Descrição           |
|--------|---------------------|---------------------|
| GET    | `/api/health`       | Status da API       |
| POST   | `/api/auth/login`   | Login (obter token) |
| POST   | `/api/auth/register`| Registrar usuário   |

### Protegidos (com Bearer Token)

| Método | Rota                  | Descrição                    |
|--------|-----------------------|------------------------------|
| GET    | `/api/user/me`        | Perfil do usuário logado     |
| GET    | `/api/entries`        | Listar lançamentos (filtros) |
| GET    | `/api/entries/:id`    | Buscar lançamento por ID     |
| POST   | `/api/entries`        | Criar novo lançamento        |
| PUT    | `/api/entries/:id`    | Atualizar lançamento         |
| DELETE | `/api/entries/:id`    | Excluir lançamento           |
| DELETE | `/api/entries`        | Excluir todos os lançamentos |
| POST   | `/api/entries/seed`   | Inserir dados demo           |

---

## 🧪 Exemplos de Requisições (Insomnia/Postman)

### 1. Login
```http
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

**Resposta:**
```json
{
  "ok": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "...",
    "username": "admin",
    "name": "Administrador"
  }
}
```

### 2. Criar Lançamento
```http
POST http://localhost:3000/api/entries
Authorization: Bearer <token>
Content-Type: application/json

{
  "type": "gasto",
  "amount": 150.50,
  "description": "Jantar Especial",
  "cardBrand": "Mastercard"
}
```

### 3. Listar Lançamentos (com filtros)
```http
GET http://localhost:3000/api/entries?type=gasto&q=jantar&limit=10
Authorization: Bearer <token>
```

### 4. Registrar Novo Usuário
```http
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "username": "maria",
  "password": "senha123",
  "name": "Maria Silva"
}
```

---

## 🌐 Bandeiras de Cartão Aceitas

`Visa` | `Mastercard` | `Elo` | `American Express` | `Hipercard` | `Discover` | `Diners` | `Outra`

---

## 🛡️ Segurança

- **Helmet.js:** Proteção contra vulnerabilidades comuns
- **CORS:** Configurado para aceitar requisições de qualquer origem
- **JWT:** Tokens criptografados com validade de 7 dias
- **Bcrypt:** Senhas hasheadas com salt de 10 rounds

---

## ☁️ Deploy na Nuvem

### AWS / DigitalOcean / VPS
1. Suba a pasta `/api` para seu servidor
2. Configure as variáveis de ambiente (`.env`)
3. Execute `docker-compose up --build -d`

### Render / Railway / Fly.io
1. Aponte o deploy para a pasta `/api`
2. Configure `PORT=3000` e `JWT_SECRET` nas variáveis
3. Deploy automático!

---

## 📊 Variáveis de Ambiente

Crie um arquivo `.env` baseado no `.env.example`:

```env
PORT=3000
JWT_SECRET=sua-chave-super-secreta-mude-isso
JWT_EXPIRES=7d
NODE_ENV=production
```

---

## 🧑‍💻 Desenvolvido com

- **Node.js** + **Express**
- **MongoDB** + **Mongoose** (NoSQL)
- **JWT** para autenticação
- **Bcrypt** para criptografia
- **Helmet** para segurança
- **Morgan** para logs
- **Arquitetura MVC** profissional

---

## Desenvolvedor

- 🧑‍💻 **Taylor Reis**
