const roleMiddleware = (...perfis) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Usuário não autenticado' });
    }

    if (!perfis.includes(req.user.perfil)) {
      return res.status(403).json({ success: false, error: 'Acesso proibido para este perfil' });
    }

    return next();
  };
};

module.exports = roleMiddleware;
