const crypto = require('crypto');

// Acesso ao painel /admin: uma senha só (ADMIN_SENHA no .env), sem cadastro de usuários.
// O login devolve um token assinado com a própria senha, então trocar a senha derruba os acessos antigos.
const DURACAO_TOKEN_MS = 30 * 24 * 60 * 60 * 1000;

function senhaConfigurada() {
    return Boolean(process.env.ADMIN_SENHA);
}

function resumo(texto) {
    return crypto.createHash('sha256').update(String(texto)).digest();
}

function senhaCorreta(senha) {
    if (!senhaConfigurada() || typeof senha !== 'string') return false;
    return crypto.timingSafeEqual(resumo(senha), resumo(process.env.ADMIN_SENHA));
}

function assinar(texto) {
    return crypto
        .createHmac('sha256', `kurschner-admin:${process.env.ADMIN_SENHA}`)
        .update(texto)
        .digest('base64url');
}

function gerarToken() {
    const expiraEm = Date.now() + DURACAO_TOKEN_MS;
    return { token: `${expiraEm}.${assinar(String(expiraEm))}`, expiraEm };
}

function tokenValido(token) {
    if (!senhaConfigurada() || typeof token !== 'string') return false;

    const [expiraEm, assinatura] = token.split('.');
    if (!expiraEm || !assinatura || Number(expiraEm) < Date.now()) return false;

    const esperada = Buffer.from(assinar(expiraEm));
    const recebida = Buffer.from(assinatura);
    return esperada.length === recebida.length && crypto.timingSafeEqual(esperada, recebida);
}

module.exports = { senhaConfigurada, senhaCorreta, gerarToken, tokenValido };
