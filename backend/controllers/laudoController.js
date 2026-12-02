const { listarPaginas } = require('../services/laudoService');

const PDF_EXEMPLO = '/laudo/laudo-exemplo.pdf';

async function listar(req, res) {
    try {
        const paginas = await listarPaginas();
        res.json({ pdf: PDF_EXEMPLO, paginas });
    } catch (erro) {
        console.error('Erro ao listar páginas do laudo:', erro.message);
        res.status(500).json({ mensagem: 'Não foi possível carregar o laudo.' });
    }
}

module.exports = { listar };
