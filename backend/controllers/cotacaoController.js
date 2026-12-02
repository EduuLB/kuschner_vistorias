const { validarCotacao, criarCotacao } = require('../services/cotacaoService');

async function criar(req, res) {
    const dados = req.body ?? {};

    // Campo invisível no formulário: só robôs preenchem. Responde normalmente e não grava.
    if (dados.site) {
        return res.status(201).json({ ok: true });
    }

    const { erros, cotacao } = validarCotacao(dados);
    if (Object.keys(erros).length > 0) {
        return res.status(400).json({ erros });
    }

    try {
        const id = await criarCotacao(cotacao);
        res.status(201).json({ id });
    } catch (erro) {
        console.error('Erro ao salvar cotação:', erro.message);
        res.status(500).json({ mensagem: 'Não foi possível registrar o pedido.' });
    }
}

module.exports = { criar };
