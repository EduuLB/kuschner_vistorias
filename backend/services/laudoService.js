const db = require('../config/db');

async function listarPaginas() {
    const [paginas] = await db.query(
        'SELECT numero, imagem, descricao FROM laudo_paginas ORDER BY numero'
    );
    return paginas;
}

module.exports = { listarPaginas };
