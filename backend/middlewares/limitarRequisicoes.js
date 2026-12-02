// Limita quantas requisições o mesmo IP pode fazer em uma janela de tempo.
// Guarda em memória: suficiente para um servidor só.
function limitarRequisicoes({ janelaMs, maximo }) {
    const acessos = new Map();

    return (req, res, next) => {
        const agora = Date.now();
        const recentes = (acessos.get(req.ip) ?? []).filter((momento) => agora - momento < janelaMs);

        if (recentes.length >= maximo) {
            return res.status(429).json({ mensagem: 'Muitos pedidos seguidos. Tente de novo em instantes.' });
        }

        recentes.push(agora);
        acessos.set(req.ip, recentes);
        next();
    };
}

module.exports = limitarRequisicoes;
