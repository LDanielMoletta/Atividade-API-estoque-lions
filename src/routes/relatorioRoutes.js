const express = require('express');
const relatorioController = require('../controllers/relatorioController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(authMiddleware);
router.get('/saldo', relatorioController.saldoAtual);
router.get('/historico', relatorioController.historico);

module.exports = router;
