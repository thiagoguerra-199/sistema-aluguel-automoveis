const bcrypt = require('bcryptjs');
const Usuario = require('../models/Usuario');
const Pedido = require('../models/Pedido');
const ContratoCredito = require('../models/ContratoCredito');
const Automovel = require('../models/Automovel');

async function listar(req, res, next) {
    try {
        const agentes = await Usuario.find({ perfil: 'agente' }).sort({ nome: 1 });
        res.render('agentes/lista', { agentes });
    } catch (erro) {
        next(erro);
    }
}

async function editar(req, res, next) {
    try {
        const agente = await Usuario.findById(req.session.usuario.id);
        res.render('agentes/editar', { agente, erro: null });
    } catch (erro) {
        next(erro);
    }
}

async function atualizar(req, res, next) {
    try {
        const agente = await Usuario.findById(req.session.usuario.id);
        if (!agente) return res.status(404).render('erro', { mensagem: 'Agente não encontrado.' });
        const emailUsado = await Usuario.exists({ email: req.body.email.toLowerCase(), _id: { $ne: agente._id } });
        const cnpjUsado = await Usuario.exists({ cnpj: req.body.cnpj, _id: { $ne: agente._id } });
        if (!req.body.nome || !req.body.email || !req.body.cnpj || !req.body.endereco || emailUsado || cnpjUsado) {
            return res.status(400).render('agentes/editar', { agente, erro: 'Confira os dados e use um e-mail e CNPJ ainda não cadastrados.' });
        }
        Object.assign(agente, {
            nome: req.body.nome,
            email: req.body.email,
            cnpj: req.body.cnpj,
            endereco: req.body.endereco
        });
        if (req.body.novaSenha) {
            if (req.body.novaSenha.length < 8) return res.status(400).render('agentes/editar', { agente, erro: 'A nova senha deve ter pelo menos oito caracteres.' });
            agente.senha = await bcrypt.hash(req.body.novaSenha, 10);
        }
        await agente.save();
        req.session.usuario.nome = agente.nome;
        req.session.mensagem = 'Cadastro atualizado.';
        res.redirect('/agentes');
    } catch (erro) {
        next(erro);
    }
}

async function excluir(req, res, next) {
    try {
        const agenteId = req.session.usuario.id;
        const temAutomovel = await Automovel.exists({ proprietario: agenteId });
        const temAvaliacao = await Pedido.exists({ 'avaliacao.agente': agenteId });
        const temContrato = await ContratoCredito.exists({ banco: agenteId });
        if (temAutomovel || temAvaliacao || temContrato) return res.status(400).render('erro', { mensagem: 'Não é possível excluir um agente com registros associados.' });
        await Usuario.findByIdAndDelete(agenteId);
        req.session.destroy(() => res.redirect('/'));
    } catch (erro) {
        next(erro);
    }
}

module.exports = { listar, editar, atualizar, excluir };
