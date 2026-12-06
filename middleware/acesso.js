function exigirLogin(req, res, next) {
    if (!req.session.usuario) return res.redirect('/login');
    next();
}

function exigirPerfil(perfil) {
    return (req, res, next) => {
        if (!req.session.usuario || req.session.usuario.perfil !== perfil) {
            return res.status(403).render('erro', { mensagem: 'Você não tem acesso a esta página.' });
        }
        next();
    };
}

function exigirBanco(req, res, next) {
    if (!req.session.usuario || req.session.usuario.tipoAgente !== 'banco') {
        return res.status(403).render('erro', { mensagem: 'Esta página é exclusiva para agentes de banco.' });
    }
    next();
}

module.exports = { exigirLogin, exigirPerfil, exigirBanco };
