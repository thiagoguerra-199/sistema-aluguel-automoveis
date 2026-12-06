const bcrypt = require('bcryptjs');
const Usuario = require('../models/Usuario');

function paginaCadastro(req, res) {
    res.render('cadastro', { erro: null });
}

function paginaLogin(req, res) {
    res.render('login', { erro: null });
}

async function cadastrar(req, res, next) {
    try {
        const { perfil, nome, email, senha, cpf, rg, endereco, profissao, cnpj, tipoAgente } = req.body;
        if (!nome || !email || !senha || senha.length < 8) {
            return res.status(400).render('cadastro', { erro: 'Preencha os campos. A senha deve ter pelo menos oito caracteres.' });
        }
        if (!['cliente', 'agente'].includes(perfil)) {
            return res.status(400).render('cadastro', { erro: 'Escolha cliente ou agente.' });
        }
        if (perfil === 'cliente' && (!cpf || !rg || !endereco || !profissao)) {
            return res.status(400).render('cadastro', { erro: 'Preencha todos os dados do cliente.' });
        }
        if (perfil === 'agente' && (!cnpj || !endereco || !['empresa', 'banco'].includes(tipoAgente))) {
            return res.status(400).render('cadastro', { erro: 'Preencha os dados do agente.' });
        }
        const emailExistente = await Usuario.exists({ email: email.toLowerCase() });
        const documentoExistente = perfil === 'cliente'
            ? await Usuario.exists({ cpf })
            : await Usuario.exists({ cnpj });
        if (emailExistente || documentoExistente) {
            return res.status(400).render('cadastro', { erro: 'E-mail, CPF ou CNPJ já cadastrado.' });
        }
        const dados = {
            perfil,
            nome,
            email,
            senha: await bcrypt.hash(senha, 10),
            endereco
        };
        if (perfil === 'cliente') Object.assign(dados, { cpf, rg, profissao, vinculos: [] });
        if (perfil === 'agente') Object.assign(dados, { cnpj, tipoAgente });
        await Usuario.create(dados);
        req.session.mensagem = 'Cadastro feito. Agora entre na sua conta.';
        res.redirect('/login');
    } catch (erro) {
        if (erro.code === 11000) return res.status(400).render('cadastro', { erro: 'Esse e-mail, CPF ou CNPJ já foi usado.' });
        next(erro);
    }
}

async function entrar(req, res, next) {
    try {
        const usuario = await Usuario.findOne({ email: (req.body.email || '').toLowerCase() });
        if (!usuario || !(await bcrypt.compare(req.body.senha || '', usuario.senha))) {
            return res.status(400).render('login', { erro: 'E-mail ou senha incorretos.' });
        }
        req.session.usuario = {
            id: usuario._id.toString(),
            nome: usuario.nome,
            perfil: usuario.perfil,
            tipoAgente: usuario.tipoAgente
        };
        res.redirect('/');
    } catch (erro) {
        next(erro);
    }
}

function sair(req, res) {
    req.session.destroy(() => res.redirect('/login'));
}

module.exports = { paginaCadastro, paginaLogin, cadastrar, entrar, sair };
