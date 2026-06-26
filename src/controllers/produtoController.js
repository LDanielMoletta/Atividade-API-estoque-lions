const produtoRepository = require('../repositories/produtoRepository');

const createProduto = async (req, res) => {
  try {
    const { nome, codigo, descricao, preco, categoria } = req.body;

    if (!nome || !codigo || preco === undefined) {
      return res.status(400).json({ success: false, error: 'Nome, código e preço são obrigatórios' });
    }

    const produto = await produtoRepository.createProduto({ nome, codigo, descricao, preco, categoria });
    return res.status(201).json({ success: true, data: produto });
  } catch (error) {
    console.error(error);
    const message = error.code === 11000 ? 'Código de produto já existe' : 'Erro ao criar produto';
    return res.status(500).json({ success: false, error: message });
  }
};

const listProdutos = async (req, res) => {
  try {
    const produtos = await produtoRepository.findAllProdutos();
    return res.status(200).json({ success: true, data: produtos });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: 'Erro ao listar produtos' });
  }
};

const getProdutoById = async (req, res) => {
  try {
    const { id } = req.params;
    const produto = await produtoRepository.findProdutoById(id);

    if (!produto) {
      return res.status(404).json({ success: false, error: 'Produto não encontrado' });
    }

    return res.status(200).json({ success: true, data: produto });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: 'Erro ao buscar produto' });
  }
};

const updateProduto = async (req, res) => {
  try {
    const { id } = req.params;
    const produtoData = { ...req.body };
    delete produtoData.saldoAtual;

    const produtoAtualizado = await produtoRepository.updateProduto(id, produtoData);
    if (!produtoAtualizado) {
      return res.status(404).json({ success: false, error: 'Produto não encontrado' });
    }

    return res.status(200).json({ success: true, data: produtoAtualizado });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: 'Erro ao atualizar produto' });
  }
};

const deleteProduto = async (req, res) => {
  try {
    const { id } = req.params;
    const produtoDeletado = await produtoRepository.deleteProduto(id);

    if (!produtoDeletado) {
      return res.status(404).json({ success: false, error: 'Produto não encontrado' });
    }

    return res.status(200).json({ success: true, data: { message: 'Produto excluído com sucesso' } });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: 'Erro ao excluir produto' });
  }
};

module.exports = {
  createProduto,
  listProdutos,
  getProdutoById,
  updateProduto,
  deleteProduto,
};
