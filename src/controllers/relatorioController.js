const produtoRepository = require('../repositories/produtoRepository');
const movimentacaoRepository = require('../repositories/movimentacaoRepository');

const saldoAtual = async (req, res) => {
  try {
    const produtos = await produtoRepository.findAllProdutos();
    return res.status(200).json({ success: true, data: produtos });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: 'Erro ao consultar saldo atual' });
  }
};

const historico = async (req, res) => {
  try {
    const movimentacoes = await movimentacaoRepository.findAllHistorico();
    const historicoFormatado = movimentacoes.map((mov) => ({
      id: mov._id,
      produto: mov.produto ? { id: mov.produto._id, nome: mov.produto.nome, codigo: mov.produto.codigo } : null,
      usuario: mov.usuario ? { id: mov.usuario._id, nome: mov.usuario.nome, email: mov.usuario.email } : null,
      tipo: mov.tipo,
      quantidade: mov.quantidade,
      motivo: mov.motivo,
      data: mov.data,
    }));

    return res.status(200).json({ success: true, data: historicoFormatado });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: 'Erro ao consultar histórico de movimentações' });
  }
};

module.exports = {
  saldoAtual,
  historico,
};
