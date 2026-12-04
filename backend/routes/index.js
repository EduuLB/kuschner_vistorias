const { Router } = require('express');
const cotacaoController = require('../controllers/cotacaoController');
const laudoController = require('../controllers/laudoController');
const adminController = require('../controllers/adminController');
const limitarRequisicoes = require('../middlewares/limitarRequisicoes');
const autenticarAdmin = require('../middlewares/autenticarAdmin');

const router = Router();

router.post('/cotacoes', limitarRequisicoes({ janelaMs: 60_000, maximo: 5 }), cotacaoController.criar);
router.get('/laudo', laudoController.listar);

// Painel do Matheus (/admin)
router.post('/admin/login', limitarRequisicoes({ janelaMs: 15 * 60_000, maximo: 10 }), adminController.login);
router.get('/admin/cotacoes', autenticarAdmin, adminController.listar);
router.patch('/admin/cotacoes/:id', autenticarAdmin, adminController.atualizar);

module.exports = router;
