const Movimentacao = require('../models/Movimentacao');

const createMovimentacao = async (movimentacaoData) => {
  const movimentacao = new Movimentacao(movimentacaoData);
  return movimentacao.save();
};

const findAllHistorico = async () => {
  return Movimentacao.find()
    .populate('produto', 'nome codigo')
    .populate('usuario', 'nome email')
    .sort({ data: -1 });
};

const findMovimentacaoById = async (id) => {
  return Movimentacao.findById(id);
};

module.exports = {
  createMovimentacao,
  findAllHistorico,
  findMovimentacaoById,
};
