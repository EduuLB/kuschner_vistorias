# Sistema de Vistorias Veiculares

Sistema web para gerenciamento de vistorias de veículos, desenvolvido como projeto Full Stack.

## Tecnologias utilizadas

### Frontend
- React
- Vite
- JavaScript
- Axios
- React Router DOM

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
site-vistorias/
│
├── frontend/
│   └── src/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── database/
│
├── .gitignore
└── README.md
```

## Requisitos para execução

- Node.js (versão LTS)
- npm
- MySQL Server
- Git

## Instalação

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
cd site-vistorias
```

### 2. Instalar as dependências do frontend

```bash
cd frontend
npm install
```

### 3. Instalar as dependências do backend

```bash
cd ../backend
npm install
```

### 4. Configurar o banco de dados

Criar o banco de dados no MySQL:

```sql
CREATE DATABASE site_vistorias;
```

### 5. Configurar as variáveis de ambiente

Criar um arquivo `.env` dentro da pasta `backend`, utilizando como referência o arquivo `.