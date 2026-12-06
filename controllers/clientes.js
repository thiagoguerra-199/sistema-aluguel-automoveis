const bcrypt = require('bcryptjs');
const Usuario = require('../models/Usuario');
const Pedido = require('../models/Pedido');
const Automovel = require('../models/Automovel');

async function meusDados(req, res, next) {
    try {
        const cliente = await Usuario.findById(req.session.usuario.id);
        res.render('cliente-perfil', { cliente, erro: null });
    } catch (erro) {
        next(erro);
    }
}

async function atualizar(req, res, next) {
    try {
        const cliente = await Usuario.findById(req.session.usuario.id);
        const empregadores = [].concat(req.body.empregador || []);
        const rendimentos = [].concat(req.body.rendimento || []);
        const vinculos = [];
        if (!cliente) return res.status(404).render('erro', { mensagem: 'Cadastro não encontrado.' });
        if (!req.body.nome || !req.body.email || !req.body.cpf || !req.body.rg || !req.body.endereco || !req.body.profissao) {
            return res.status(400).render('cliente-perfil', { cliente, erro: 'Preencha todos os dados do cliente.' });
        }
        if (empregadores.length > 3) return res.status(400).render('cliente-perfil', { cliente, erro: 'Você pode cadastrar no máximo três vínculos.' });
        for (let i = 0; i < empregadores.length; i++) {
            if (!empregadores[i] && !rendimentos[i]) continue;
            const rendimento = Number(rendimentos[i]);
            if (!empregadores[i] || !Number.isFinite(rendimento) || rendimento < 0) {
                return res.status(400).render('cliente-perfil', { cliente, erro: 'Confira empregador e rendimento.' });
            }
            vinculos.push({ empregador: empregadores[i], rendimento });
        }
        const emailUsado = await Usuario.exists({ email: req.body.email.toLowerCase(), _id: { $ne: cliente._id } });
        const cpfUsado = await Usuario.exists({ cpf: req.body.cpf, _id: { $ne: cliente._id } });
        if (emailUsado || cpfUsado) return res.status(400).render('cliente-perfil', { cliente, erro: 'E-mail ou CPF já cadastrado.' });
        Object.assign(cliente, {
            nome: req.body.nome,
            email: req.body.email,
            cpf: req.body.cpf,
            rg: req.body.rg,
            endereco: req.body.endereco,
            profissao: req.body.profissao,
            vinculos
        });
        if (req.body.novaSenha) {
            if (req.body.novaSenha.length < 8) return res.status(400).render('cliente-perfil', { cliente, erro: 'A nova senha deve ter pelo menos oito caracteres.' });
            cliente.senha = await bcrypt.hash(req.body.novaSenha, 10);
        }
        await cliente.save();
        req.session.usuario.nome = cliente.nome;
        req.session.mensagem = 'Cadastro atualizado.';
        res.redirect('/clientes/meu-cadastro');
    } catch (erro) {
        next(erro);
    }
}

async function excluir(req, res, next) {
    try {
        const temPedido = await Pedido.exists({ cliente: req.session.usuario.id });
        const temAutomovel = await Automovel.exists({ proprietario: req.session.usuario.id });
        if (temPedido || temAutomovel) return res.status(400).render('erro', { mensagem: 'Não é possível excluir uma conta com pedidos ou automóveis associados.' });
        await Usuario.findOneAndDelete({ _id: req.session.usuario.id, perfil: 'cliente' });
        req.session.destroy(() => res.redirect('/'));
    } catch (erro) {
        next(erro);
    }
}

module.exports = { meusDados, atualizar, excluir };
