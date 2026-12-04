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

const STATUS = ['novo', 'respondido', 'fechado'];
const LIMITE_LISTA = 200;

// status null = todos os pedidos. Mais recentes primeiro.
async function listarCotacoes(status) {
    const filtro = status ? 'WHERE status = ?' : '';
    const [linhas] = await db.query(
        `SELECT id, tipo, nome, modelo, telefone, ano, cidade, status, criado_em
           FROM cotacoes ${filtro}
          ORDER BY criado_em DESC, id DESC
          LIMIT ${LIMITE_LISTA}`,
        status ? [status] : []
    );
    return linhas;
}

async function contarPorStatus() {
    const [linhas] = await db.query('SELECT status, COUNT(*) AS total FROM cotacoes GROUP BY status');
    const contagem = Object.fromEntries(STATUS.map((status) => [status, 0]));
    for (const { status, total } of linhas) contagem[status] = Number(total);
    return contagem;
}

async function atualizarStatus(id, status) {
    const [resultado] = await db.execute('UPDATE cotacoes SET status = ? WHERE id = ?', [status, id]);
    return resultado.affectedRows > 0;
}

module.exports = { STATUS, validarCotacao, criarCotacao, listarCotacoes, contarPorStatus, atualizarStatus };
