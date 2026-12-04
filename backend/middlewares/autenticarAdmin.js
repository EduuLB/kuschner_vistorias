const { senhaConfigurada, tokenValido } = require('../services/authService');

// Protege as rotas do painel: exige "Authorization: Bearer <token>" vindo do login.
function autenticarAdmin(req, res, next) {
    res.set('Cache-Control', 'no-store');

    if (!senhaConfigurada()) {
        return res.status(503).json({ mensagem: 'Painel ainda não configurado no servidor.' });
    }

    const [tipo, token] = (req.get('Authorization') ?? '').split(' ');
    if (tipo !== 'Bearer' || !tokenValido(token)) {
        return res.status(401).json({ mensagem: 'Entre novamente.' });
    }

    next();
}

module.exports = autenticarAdmin;
