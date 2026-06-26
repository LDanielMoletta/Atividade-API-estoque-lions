const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/userRepository');

const register = async (req, res) => {
  try {
    const { nome, email, senha, perfil } = req.body;

    if (!nome || !email || !senha || !perfil) {
      return res.status(400).json({ success: false, error: 'Campos obrigatórios não preenchidos' });
    }

    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({ success: false, error: 'Email já cadastrado' });
    }

    const user = await userRepository.createUser({ nome, email, senha, perfil });
    return res.status(201).json({ success: true, data: { id: user._id, nome: user.nome, email: user.email, perfil: user.perfil } });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: 'Erro ao cadastrar usuário' });
  }
};

const login = async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({ success: false, error: 'Email e senha são obrigatórios' });
    }

    const user = await userRepository.findByEmail(email);
    if (!user) {
      return res.status(401).json({ success: false, error: 'Credenciais inválidas' });
    }

    const passwordMatch = await user.comparePassword(senha);
    if (!passwordMatch) {
      return res.status(401).json({ success: false, error: 'Credenciais inválidas' });
    }

    const token = jwt.sign({ id: user._id, perfil: user.perfil }, process.env.JWT_SECRET, {
      expiresIn: '8h',
    });

    return res.status(200).json({ success: true, data: { token } });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: 'Erro ao efetuar login' });
  }
};

module.exports = {
  register,
  login,
};
