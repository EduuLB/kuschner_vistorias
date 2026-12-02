const path = require('path');
const express = require('express');
const cors = require('cors');
const rotas = require('./routes');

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
app.use(express.static(path.join(__dirname, '..', 'frontend', 'dist')));

app.get('/', (req, res) => {
    res.send('API do sistema de vistorias funcionando!');
});

module.exports = app;
