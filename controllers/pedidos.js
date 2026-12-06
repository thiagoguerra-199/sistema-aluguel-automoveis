const Pedido = require('../models/Pedido');
const Automovel = require('../models/Automovel');
const Usuario = require('../models/Usuario');
const ContratoCredito = require('../models/ContratoCredito');

async function listar(req, res, next) {
    try {
        const filtro = req.session.usuario.perfil === 'cliente' ? { cliente: req.session.usuario.id } : {};
        const pedidos = await Pedido.find(filtro).populate('cliente', 'nome').populate('automovel', 'marca modelo placa').populate('avaliacao.agente', 'nome').sort({ createdAt: -1 });
        res.render('pedidos/lista', { pedidos });
    } catch (erro) {
        next(erro);
    }
}

async function novo(req, res, next) {
    try {
        const automoveis = await Automovel.find().sort({ marca: 1, modelo: 1 });
        res.render('pedidos/formulario', { pedido: null, automoveis, erro: null });
    } catch (erro) {
        next(erro);
    }
}

async function buscarDoCliente(id, cliente) {
    return Pedido.findOne({ _id: id, cliente });
}

async function editar(req, res, next) {
    try {
        const pedido = await buscarDoCliente(req.params.id, req.session.usuario.id);
        if (!pedido) return res.status(404).render('erro', { mensagem: 'Pedido não encontrado.' });
        if (!['Em an\u00e1lise', 'Reprovado'].includes(pedido.status)) return res.status(400).render('erro', { mensagem: 'Pedido so pode ser editado em analise ou reprovado.' });
        const automoveis = await Automovel.find().sort({ marca: 1, modelo: 1 });
        res.render('pedidos/formulario', { pedido, automoveis, erro: null });
    } catch (erro) {
        next(erro);
    }
}

function datasValidas(inicio, fim) {
    const dataInicio = new Date(inicio);
    const dataFim = new Date(fim);
    return !Number.isNaN(dataInicio.getTime()) && !Number.isNaN(dataFim.getTime()) && dataInicio < dataFim;
}

async function criar(req, res, next) {
    try {
        if (!datasValidas(req.body.inicio, req.body.fim)) return res.status(400).render('erro', { mensagem: 'Informe um período válido.' });
        if (!await Automovel.exists({ _id: req.body.automovel })) return res.status(400).render('erro', { mensagem: 'Selecione um automóvel cadastrado.' });
        await Pedido.create({ cliente: req.session.usuario.id, automovel: req.body.automovel, inicio: req.body.inicio, fim: req.body.fim });
        req.session.mensagem = 'Pedido criado e enviado para análise.';
        res.redirect('/pedidos');
    } catch (erro) {
        next(erro);
    }
}

async function atualizar(req, res, next) {
    try {
        const pedido = await buscarDoCliente(req.params.id, req.session.usuario.id);
        if (!pedido) return res.status(404).render('erro', { mensagem: 'Pedido não encontrado.' });
        if (!['Em an\u00e1lise', 'Reprovado'].includes(pedido.status)) return res.status(400).render('erro', { mensagem: 'Pedido so pode ser editado em analise ou reprovado.' });
        if (!datasValidas(req.body.inicio, req.body.fim) || !await Automovel.exists({ _id: req.body.automovel })) return res.status(400).render('erro', { mensagem: 'Confira o automóvel e o período.' });
        pedido.automovel = req.body.automovel;
        pedido.inicio = req.body.inicio;
        pedido.fim = req.body.fim;
        if (pedido.status === 'Reprovado') {
            pedido.status = 'Em an\u00e1lise';
            pedido.set('avaliacao', undefined);
        }
        await pedido.save();
        req.session.mensagem = 'Pedido atualizado.';
        res.redirect('/pedidos');
    } catch (erro) {
        next(erro);
    }
}

async function cancelar(req, res, next) {
    try {
        const pedido = await buscarDoCliente(req.params.id, req.session.usuario.id);
        if (!pedido) return res.status(404).render('erro', { mensagem: 'Pedido não encontrado.' });
        if (pedido.status === 'Contrato em execução') return res.status(400).render('erro', { mensagem: 'Um contrato em execução não pode ser cancelado por esta tela.' });
        pedido.status = 'Cancelado';
        await pedido.save();
        req.session.mensagem = 'Pedido cancelado.';
        res.redirect('/pedidos');
    } catch (erro) {
        next(erro);
    }
}

async function detalhes(req, res, next) {
    try {
        const filtro = { _id: req.params.id };
        if (req.session.usuario.perfil === 'cliente') filtro.cliente = req.session.usuario.id;
        const pedido = await Pedido.findOne(filtro).populate('cliente', 'nome').populate('automovel').populate('avaliacao.agente', 'nome');
        if (!pedido) return res.status(404).render('erro', { mensagem: 'Pedido não encontrado.' });
        const agentes = req.session.usuario.perfil === 'agente' ? await Usuario.find({ perfil: 'agente' }).sort({ nome: 1 }) : [];
        const contrato = await ContratoCredito.findOne({ pedido: pedido._id }).populate('banco', 'nome');
        res.render('pedidos/detalhe', { pedido, agentes, contrato });
    } catch (erro) {
        next(erro);
    }
}

async function avaliar(req, res, next) {
    try {
        const pedido = await Pedido.findById(req.params.id);
        if (!pedido) return res.status(404).render('erro', { mensagem: 'Pedido não encontrado.' });
        if (pedido.status !== 'Em análise') return res.status(400).render('erro', { mensagem: 'Este pedido não está aguardando avaliação.' });
        if (!['aprovado', 'reprovado'].includes(req.body.parecer) || !req.body.justificativa || !req.body.justificativa.trim()) return res.status(400).render('erro', { mensagem: 'Informe o parecer e a justificativa.' });
        pedido.avaliacao = { agente: req.session.usuario.id, data: new Date(), parecer: req.body.parecer, justificativa: req.body.justificativa.trim() };
        pedido.status = req.body.parecer === 'aprovado' ? 'Aprovado' : 'Reprovado';
        await pedido.save();
        req.session.mensagem = 'Avaliação registrada.';
        res.redirect(`/pedidos/${pedido._id}`);
    } catch (erro) {
        next(erro);
    }
}

async function executar(req, res, next) {
    try {
        const pedido = await Pedido.findById(req.params.id);
        if (!pedido) return res.status(404).render('erro', { mensagem: 'Pedido não encontrado.' });
        if (pedido.status !== 'Aprovado') return res.status(400).render('erro', { mensagem: 'Só pedidos aprovados podem entrar em execução.' });
        pedido.status = 'Contrato em execução';
        await pedido.save();
        req.session.mensagem = 'Pedido colocado em execução.';
        res.redirect(`/pedidos/${pedido._id}`);
    } catch (erro) {
        next(erro);
    }
}

module.exports = { listar, novo, editar, criar, atualizar, cancelar, detalhes, avaliar, executar };








