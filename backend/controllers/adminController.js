const { senhaConfigurada, senhaCorreta, gerarToken } = require('../services/authService');
const { STATUS, listarCotacoes, contarPorStatus, atualizarStatus } = require('../services/cotacaoService');

function login(req, res) {
    res.set('Cache-Control', 'no-store');

    if (!senhaConfigurada()) {
        return res.status(503).json({ mensagem: 'Painel ainda não configurado no servidor.' });
    }
    if (!senhaCorreta(req.body?.senha)) {
        return res.status(401).json({ mensagem: 'Senha incorreta.' });
    }

    res.json(gerarToken());
}

async function listar(req, res) {
    const status = STATUS.includes(req.query.status) ? req.query.status : null;

    try {
        const [cotacoes, contagem] = await Promise.all([listarCotacoes(status), contarPorStatus()]);
        res.json({ cotacoes, contagem });
    } catch (erro) {
        console.error('Erro ao listar cotações:', erro.message);
        res.status(500).json({ mensagem: 'Não foi possível carregar os pedidos.' });
    }
}

async function atualizar(req, res) {
    const id = Number(req.params.id);
    const { status } = req.body ?? {};

    if (!Number.isInteger(id) || id < 1 || !STATUS.includes(status)) {
        return res.status(400).json({ mensagem: 'Pedido ou situação inválidos.' });
    }

    try {
        const encontrado = await atualizarStatus(id, status);
        if (!encontrado) return res.status(404).json({ mensagem: 'Pedido não encontrado.' });
        res.json({ id, status });
    } catch (erro) {
        console.error('Erro ao atualizar cotação:', erro.message);
        res.status(500).json({ mensagem: 'Não foi possível atualizar o pedido.' });
    }
}

module.exports = { login, listar, atualizar };
