const Pedido = require('../models/Pedido');
const ContratoCredito = require('../models/ContratoCredito');

async function listar(req, res, next) {
    try {
        const contratos = await ContratoCredito.find({ banco: req.session.usuario.id })
            .populate({ path: 'pedido', populate: { path: 'cliente', select: 'nome' } })
            .sort({ createdAt: -1 });
        res.render('contratos/lista', { contratos });
    } catch (erro) {
        next(erro);
    }
}

async function novo(req, res, next) {
    try {
        const contratos = await ContratoCredito.find({}, 'pedido');
        const usados = contratos.map(contrato => contrato.pedido.toString());
        const pedidos = await Pedido.find({ status: 'Aprovado' }).populate('cliente', 'nome').populate('automovel', 'marca modelo');
        const disponiveis = pedidos.filter(pedido => !usados.includes(pedido._id.toString()));
        res.render('contratos/formulario', { pedidos: disponiveis, contrato: null, erro: null });
    } catch (erro) {
        next(erro);
    }
}

async function editar(req, res, next) {
    try {
        const contrato = await ContratoCredito.findOne({ _id: req.params.id, banco: req.session.usuario.id })
            .populate({ path: 'pedido', populate: [{ path: 'cliente', select: 'nome' }, { path: 'automovel', select: 'marca modelo' }] });
        if (!contrato) return res.status(404).render('erro', { mensagem: 'Contrato não encontrado.' });
        res.render('contratos/formulario', { pedidos: [], contrato, erro: null });
    } catch (erro) {
        next(erro);
    }
}

async function criar(req, res, next) {
    try {
        const pedido = await Pedido.findById(req.body.pedido);
        const valor = Number(req.body.valor);
        const prazo = Number(req.body.prazo);
        if (!pedido || pedido.status !== 'Aprovado' || !Number.isFinite(valor) || valor <= 0 || !Number.isInteger(prazo) || prazo < 1) {
            return res.status(400).render('erro', { mensagem: 'Escolha um pedido aprovado e informe valor e prazo válidos.' });
        }
        if (await ContratoCredito.exists({ pedido: pedido._id })) return res.status(400).render('erro', { mensagem: 'Este pedido já tem contrato.' });
        await ContratoCredito.create({ pedido: pedido._id, banco: req.session.usuario.id, valor, prazo, situacao: 'Ativo' });
        pedido.status = 'Contrato em execução';
        await pedido.save();
        req.session.mensagem = 'Contrato de crédito criado.';
        res.redirect('/contratos');
    } catch (erro) {
        next(erro);
    }
}

async function atualizar(req, res, next) {
    try {
        const contrato = await ContratoCredito.findOne({ _id: req.params.id, banco: req.session.usuario.id });
        const valor = Number(req.body.valor);
        const prazo = Number(req.body.prazo);
        if (!contrato) return res.status(404).render('erro', { mensagem: 'Contrato não encontrado.' });
        if (!Number.isFinite(valor) || valor <= 0 || !Number.isInteger(prazo) || prazo < 1 || !['Ativo', 'Quitado', 'Cancelado'].includes(req.body.situacao)) {
            return res.status(400).render('erro', { mensagem: 'Confira o valor, o prazo e a situação.' });
        }
        contrato.valor = valor;
        contrato.prazo = prazo;
        contrato.situacao = req.body.situacao;
        await contrato.save();
        if (contrato.situacao === 'Cancelado') await Pedido.findByIdAndUpdate(contrato.pedido, { status: 'Aprovado' });
        req.session.mensagem = 'Contrato atualizado.';
        res.redirect('/contratos');
    } catch (erro) {
        next(erro);
    }
}

async function excluir(req, res, next) {
    try {
        const contrato = await ContratoCredito.findOne({ _id: req.params.id, banco: req.session.usuario.id });
        if (!contrato) return res.status(404).render('erro', { mensagem: 'Contrato não encontrado.' });
        await Pedido.findByIdAndUpdate(contrato.pedido, { status: 'Aprovado' });
        await contrato.deleteOne();
        req.session.mensagem = 'Contrato excluído e pedido devolvido para aprovado.';
        res.redirect('/contratos');
    } catch (erro) {
        next(erro);
    }
}

module.exports = { listar, novo, editar, criar, atualizar, excluir };
