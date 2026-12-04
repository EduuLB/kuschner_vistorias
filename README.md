# Kurschner Vistorias Cautelares

Site de página única da Kurschner Vistorias Cautelares (Navegantes, Itajaí e região): apresenta o serviço,
fotos de vistorias reais, o laudo de exemplo e um formulário de cotação que grava o pedido e abre o
WhatsApp do Matheus com a mensagem pronta.

Em `/admin` o Matheus vê os pedidos gravados, chama o cliente no WhatsApp e marca cada um como
novo, respondido ou fechado.

## Tecnologias utilizadas

### Frontend
- React
- Vite
- JavaScript

### Backend
- Node.js
- Express
- MySQL2
- Cors
- Dotenv

### Banco de dados
- MySQL

## Estrutura do projeto

```text
kuschner_vistorias/
│
├── frontend/
│   ├── public/fotos/          # fotos das vistorias
│   └── src/
│       ├── components/        # seções da página (Topo, Vistorias, Laudo, Dúvidas, Rodapé...)
│       ├── admin/             # painel /admin (login e lista de pedidos)
│       ├── config.js          # telefone, WhatsApp e e-mail do site
│       └── App.jsx
│
├── backend/
│   ├── config/db.js           # conexão com o MySQL
│   ├── controllers/
│   ├── middlewares/           # limite de pedidos por IP e login do painel
│   ├── routes/
│   ├── services/
│   ├── public/laudo/          # páginas do laudo de exemplo e o PDF
│   ├── app.js
│   ├── server.js
│   └── .env.example
│
├── database/
│   ├── schema.sql             # banco, tabelas e páginas do laudo
│   ├── usuario-dev.sql        # usuário do banco para desenvolvimento
│   └── migracoes/             # mudanças para bancos já criados
│
├── .gitignore
└── README.md
```

## API

| Método | Rota             | O que faz |
| ------ | ---------------- | --------- |
| POST   | `/api/cotacoes`  | Grava um pedido de cotação (`tipo`, `nome`, `modelo`, `telefone`, `ano`, `cidade`). Até 5 pedidos por minuto por IP. |
| GET    | `/api/laudo`     | Lista as páginas do laudo de exemplo e o link do PDF. |
| POST   | `/api/admin/login` | Recebe `senha` e devolve um token válido por 30 dias. Até 10 tentativas a cada 15 minutos por IP. |
| GET    | `/api/admin/cotacoes?status=novo` | Lista os 200 pedidos mais recentes (filtro opcional: `novo`, `respondido`, `fechado`) e a contagem por situação. Exige `Authorization: Bearer <token>`. |
| PATCH  | `/api/admin/cotacoes/:id` | Muda a situação de um pedido (`status`). Exige o token. |

## Requisitos para execução

- Node.js (versão LTS)
- npm
- MySQL Server
- Git

## Instalação

### 1. Clonar o repositório

```bash
git clone https://github.com/EduuLB/kuschner_vistorias.git
cd kuschner_vistorias
```

### 2. Criar o banco de dados

Como administrador do MySQL:

```bash
sudo mysql -e "CREATE DATABASE IF NOT EXISTS site_vistorias CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
sudo mysql < database/schema.sql
sudo mysql < database/usuario-dev.sql
```

O primeiro cria o banco `site_vistorias`. O segundo cria as tabelas `cotacoes` e `laudo_paginas`.
O terceiro cria o usuário `kurschner` usado em desenvolvimento.

Se o banco foi criado antes do painel `/admin`, rode também a migração (uma vez só):

```bash
sudo mysql < database/migracoes/001_status_cotacoes.sql
```

### 3. Configurar as variáveis de ambiente

```bash
cp backend/.env.example backend/.env
```

Em produção, troque `DB_USER` e `DB_PASSWORD` por um usuário com senha própria.

Preencha `ADMIN_SENHA` com a senha do painel `/admin`. Sem ela o painel fica desligado.
Trocar a senha desconecta quem já estava logado.

### 4. Instalar as dependências

```bash
cd backend && npm install
cd ../frontend && npm install
```

## Como rodar

### Desenvolvimento

Em um terminal, o backend (porta 3000):

```bash
cd backend
npm run dev
```

Em outro, o frontend (porta 5173), que repassa `/api` e `/laudo` para o backend:

```bash
cd frontend
npm run dev
```

Acesse http://localhost:5173.

### Produção

O backend também entrega o site compilado:

```bash
cd frontend && npm run build
cd ../backend && npm start
```

Acesse http://localhost:3000.

## Ver os pedidos de cotação

Acesse `/admin` (em desenvolvimento: http://localhost:5173/admin) e entre com a `ADMIN_SENHA`.
