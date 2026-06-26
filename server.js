require('dotenv').config();
const app = require('./src/app');
const connectDatabase = require('./src/config/db');

const PORT = process.env.PORT || 3000;

connectDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Erro ao conectar com o banco de dados:', error.message);
    process.exit(1);
  });
