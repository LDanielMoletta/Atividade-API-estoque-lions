const express = require('express');
const produtoController = require('../controllers/produtoController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

const router = express.Router();

router.use(authMiddleware);
router.post('/', roleMiddleware('ADMIN'), produtoController.createProduto);
router.get('/', produtoController.listProdutos);
router.get('/:id', produtoController.getProdutoById);
router.put('/:id', roleMiddleware('ADMIN'), produtoController.updateProduto);
router.delete('/:id', roleMiddleware('ADMIN'), produtoController.deleteProduto);

module.exports = router;
