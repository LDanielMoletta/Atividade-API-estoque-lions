const express = require('express');
const movimentacaoController = require('../controllers/movimentacaoController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

const router = express.Router();

router.use(authMiddleware);
router.post('/', roleMiddleware('ADMIN'), movimentacaoController.createMovimentacao);

module.exports = router;
