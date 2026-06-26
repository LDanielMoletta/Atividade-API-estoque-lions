const express = require('express');
const authRoutes = require('./routes/authRoutes');
const produtoRoutes = require('./routes/produtoRoutes');
const movimentacaoRoutes = require('./routes/movimentacaoRoutes');
const relatorioRoutes = require('./routes/relatorioRoutes');

const app = express();

app.use(express.json());

app.use('/auth', authRoutes);
app.use('/produtos', produtoRoutes);
app.use('/movimentacoes', movimentacaoRoutes);
app.use('/relatorios', relatorioRoutes);

app.use((req, res) => {
  return res.status(404).json({ success: false, error: 'Endpoint não encontrado' });
});

app.use((err, req, res, next) => {
  console.error(err);
  return res.status(500).json({ success: false, error: 'Erro interno do servidor' });
});

module.exports = app;
