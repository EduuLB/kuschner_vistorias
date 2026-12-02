const db = require('../config/db');

function limparTexto(valor, tamanhoMaximo) {
    return String(valor ?? '').trim().replace(/\s+/g, ' ').slice(0, tamanhoMaximo);
}

// Mesmas regras do formulário do site (frontend/src/components/FormCotacao.jsx).
function validarCotacao(dados) {
    const erros = {};
    const tipo = dados.tipo === 'completa' ? 'completa' : 'rapida';
    const nome = limparTexto(dados.nome, 100);
    const modelo = limparTexto(dados.modelo, 100);
    const telefone = String(dados.telefone ?? '').replace(/\D/g, '');

    if (nome.length < 2) erros.nome = 'Informe seu nome.';
    if (modelo.length < 2) erros.modelo = 'Informe o veículo.';
    if (telefone.length < 10 || telefone.length > 11) erros.telefone = 'Use DDD + número.';

    let ano = null;
    let cidade = null;

    if (tipo === 'completa') {
        const anoTexto = String(dados.ano ?? '').trim();
        if (anoTexto) {
            ano = Number(anoTexto);
            const anoMaximo = new Date().getFullYear() + 1;
            if (!Number.isInteger(ano) || ano < 1950 || ano > anoMaximo) erros.ano = 'Ano inválido.';
        }
        cidade = limparTexto(dados.cidade, 80) || null;
    }

    return { erros, cotacao: { tipo, nome, modelo, telefone, ano, cidade } };
}

async function criarCotacao({ tipo, nome, modelo, telefone, ano, cidade }) {
    const [resultado] = await db.execute(
        'INSERT INTO cotacoes (tipo, nome, modelo, telefone, ano, cidade) VALUES (?, ?, ?, ?, ?, ?)',
        [tipo, nome, modelo, telefone, ano, cidade]
    );
    return resultado.insertId;
}

module.exports = { validarCotacao, criarCotacao };
