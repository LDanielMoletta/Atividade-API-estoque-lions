const produtoRepository = require('../repositories/produtoRepository');
const movimentacaoRepository = require('../repositories/movimentacaoRepository');

const createMovimentacao = async (req, res) => {
  try {
    const { produtoId, tipo, quantidade, motivo } = req.body;

    if (!produtoId || !tipo || !quantidade || !motivo) {
      return res.status(400).json({ success: false, error: 'Todos os campos são obrigatórios' });
    }

    if (!['ENTRADA', 'SAIDA'].includes(tipo)) {
      return res.status(400).json({ success: false, error: 'Tipo de movimentação inválido' });
    }

    const produto = await produtoRepository.findProdutoById(produtoId);
    if (!produto) {
      return res.status(404).json({ success: false, error: 'Produto não encontrado' });
    }

    const delta = tipo === 'ENTRADA' ? Number(quantidade) : -Number(quantidade);
    if (delta === 0 || isNaN(delta)) {
      return res.status(400).json({ success: false, error: 'Quantidade inválida' });
    }

    try {
      await produtoRepository.changeSaldo(produtoId, delta);
    } catch (error) {
      return res.status(400).json({ success: false, error: error.message || 'Estoque insuficiente' });
    }

    const movimentacao = await movimentacaoRepository.createMovimentacao({
      produto: produtoId,
      tipo,
      quantidade,
      motivo,
      usuario: req.user.id,
    });

    return res.status(201).json({ success: true, data: movimentacao });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: 'Erro ao registrar movimentação' });
  }
};

module.exports = {
  createMovimentacao,
};
