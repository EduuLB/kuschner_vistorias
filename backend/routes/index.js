const { Router } = require('express');
const cotacaoController = require('../controllers/cotacaoController');
const laudoController = require('../controllers/laudoController');
const limitarRequisicoes = require('../middlewares/limitarRequisicoes');

const router = Router();

router.post('/cotacoes', limitarRequisicoes({ janelaMs: 60_000, maximo: 5 }), cotacaoController.criar);
router.get('/laudo', laudoController.listar);

module.exports = router;
