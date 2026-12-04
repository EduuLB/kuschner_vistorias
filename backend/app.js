const path = require('path');
const express = require('express');
const cors = require('cors');
const rotas = require('./routes');
const pool = require('./config/db');

const app = express();

app.disable('x-powered-by');
app.use((req, res, next) => {
    res.set({
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
    });
    next();
});

app.use(cors());
app.use(express.json({ limit: '10kb' }));

app.use('/laudo', express.static(path.join(__dirname, 'public', 'laudo'), { maxAge: '7d' }));
app.use('/api', rotas);

// Em produção o backend também entrega o site já compilado (npm run build no frontend).
const pastaSite = path.join(__dirname, '..', 'frontend', 'dist');
app.use(express.static(pastaSite));

// O painel é a mesma aplicação React, servida pelo index.html.
app.get('/admin', (req, res, next) => {
    res.sendFile(path.join(pastaSite, 'index.html'), (erro) => erro && next());
});

app.get('/', (req, res) => {
    res.send('API do sistema de vistorias funcionando!');
});

app.get('/teste-db', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.send('Banco de dados conectado com sucesso!');
    } catch (error) {
        console.error(error);
        res.status(500).send('Erro ao conectar ao banco de dados');
    }
});

module.exports = app;
