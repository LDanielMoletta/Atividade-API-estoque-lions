const mongoose = require('mongoose');

const movimentacaoSchema = new mongoose.Schema(
  {
    produto: { type: mongoose.Schema.Types.ObjectId, ref: 'Produto', required: true },
    tipo: { type: String, required: true, enum: ['ENTRADA', 'SAIDA'] },
    quantidade: { type: Number, required: true, min: 1 },
    motivo: { type: String, required: true, trim: true },
    usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    data: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Movimentacao = mongoose.model('Movimentacao', movimentacaoSchema);
module.exports = Movimentacao;
