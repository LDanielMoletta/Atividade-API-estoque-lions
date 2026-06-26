const Produto = require('../models/Produto');

const createProduto = async (produtoData) => {
  const produto = new Produto(produtoData);
  return produto.save();
};

const findAllProdutos = async () => {
  return Produto.find();
};

const findProdutoById = async (id) => {
  return Produto.findById(id);
};

const updateProduto = async (id, produtoData) => {
  return Produto.findByIdAndUpdate(id, produtoData, { new: true, runValidators: true });
};

const deleteProduto = async (id) => {
  return Produto.findByIdAndDelete(id);
};

const changeSaldo = async (id, delta) => {
  const produto = await Produto.findById(id);
  if (!produto) {
    return null;
  }

  const novoSaldo = produto.saldoAtual + delta;
  if (novoSaldo < 0) {
    throw new Error('Estoque insuficiente');
  }

  produto.saldoAtual = novoSaldo;
  return produto.save();
};

module.exports = {
  createProduto,
  findAllProdutos,
  findProdutoById,
  updateProduto,
  deleteProduto,
  changeSaldo,
};
