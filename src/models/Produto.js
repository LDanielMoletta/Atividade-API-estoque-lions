const mongoose = require('mongoose');

const produtoSchema = new mongoose.Schema(
  {
    nome: { type: String, required: true, trim: true },
    codigo: { type: String, required: true, unique: true, trim: true },
    descricao: { type: String, trim: true, default: '' },
    preco: { type: Number, required: true, min: 0 },
    categoria: { type: String, trim: true, default: '' },
    saldoAtual: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true }
);

const Produto = mongoose.model('Produto', produtoSchema);
module.exports = Produto;
