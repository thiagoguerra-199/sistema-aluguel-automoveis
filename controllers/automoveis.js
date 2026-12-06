const Automovel = require('../models/Automovel');
const Usuario = require('../models/Usuario');
const Pedido = require('../models/Pedido');

async function listar(req, res, next) {
    try {
        const automoveis = await Automovel.find().populate('proprietario', 'nome').sort({ marca: 1 });
        res.render('automoveis/lista', { automoveis });
    } catch (erro) {
        next(erro);
    }
}

async function novo(req, res, next) {
    try {
        const proprietarios = await Usuario.find({}, 'nome perfil tipoAgente');
        res.render('automoveis/formulario', { automovel: null, proprietarios, erro: null });
    } catch (erro) {
        next(erro);
    }
}

async function donoValido(tipo, id) {
    const dono = await Usuario.findById(id);
    if (!dono) return false;
    if (tipo === 'cliente') return dono.perfil === 'cliente';
    return dono.perfil === 'agente' && dono.tipoAgente === tipo;
}

async function criar(req, res, next) {
    try {
        const { marca, modelo, ano, placa, matricula, proprietarioTipo, proprietario } = req.body;
        const anoValido = Number.isInteger(Number(ano)) && Number(ano) >= 1900;
        if (!marca || !modelo || !anoValido || !placa || !matricula || !await donoValido(proprietarioTipo, proprietario)) {
            const proprietarios = await Usuario.find({}, 'nome perfil tipoAgente');
            return res.status(400).render('automoveis/formulario', { automovel: req.body, proprietarios, erro: 'Confira os dados do automóvel.' });
        }
        await Automovel.create({ marca, modelo, ano: Number(ano), placa, matricula, proprietarioTipo, proprietario });
        req.session.mensagem = 'Automóvel cadastrado.';
        res.redirect('/automoveis');
    } catch (erro) {
        if (erro.code === 11000) return res.status(400).render('erro', { mensagem: 'A placa ou matrícula já está cadastrada.' });
        next(erro);
    }
}

async function editar(req, res, next) {
    try {
        const automovel = await Automovel.findById(req.params.id);
        const proprietarios = await Usuario.find({}, 'nome perfil tipoAgente');
        if (!automovel) return res.status(404).render('erro', { mensagem: 'Automóvel não encontrado.' });
        res.render('automoveis/formulario', { automovel, proprietarios, erro: null });
    } catch (erro) {
        next(erro);
    }
}

async function atualizar(req, res, next) {
    try {
        const automovel = await Automovel.findById(req.params.id);
        if (!automovel) return res.status(404).render('erro', { mensagem: 'Automóvel não encontrado.' });
        const ano = Number(req.body.ano);
        if (!req.body.marca || !req.body.modelo || !Number.isInteger(ano) || ano < 1900 || !req.body.placa || !req.body.matricula || !await donoValido(req.body.proprietarioTipo, req.body.proprietario)) {
            return res.status(400).render('erro', { mensagem: 'Confira os dados do automóvel.' });
        }
        Object.assign(automovel, {
            marca: req.body.marca,
            modelo: req.body.modelo,
            ano,
            placa: req.body.placa,
            matricula: req.body.matricula,
            proprietarioTipo: req.body.proprietarioTipo,
            proprietario: req.body.proprietario
        });
        await automovel.save();
        req.session.mensagem = 'Automóvel atualizado.';
        res.redirect('/automoveis');
    } catch (erro) {
        if (erro.code === 11000) return res.status(400).render('erro', { mensagem: 'A placa ou matrícula já está cadastrada.' });
        next(erro);
    }
}

async function excluir(req, res, next) {
    try {
        if (await Pedido.exists({ automovel: req.params.id })) return res.status(400).render('erro', { mensagem: 'Este automóvel tem pedidos associados.' });
        await Automovel.findByIdAndDelete(req.params.id);
        req.session.mensagem = 'Automóvel excluído.';
        res.redirect('/automoveis');
    } catch (erro) {
        next(erro);
    }
}

module.exports = { listar, novo, criar, editar, atualizar, excluir };
