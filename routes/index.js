const express = require('express');
const autenticacao = require('../controllers/autenticacao');
const clientes = require('../controllers/clientes');
const agentes = require('../controllers/agentes');
const automoveis = require('../controllers/automoveis');
const pedidos = require('../controllers/pedidos');
const contratos = require('../controllers/contratos');
const { exigirLogin, exigirPerfil, exigirBanco } = require('../middleware/acesso');

const router = express.Router();
const cliente = exigirPerfil('cliente');
const agente = exigirPerfil('agente');

router.get('/', (req, res) => res.render('inicio'));
router.get('/cadastro', autenticacao.paginaCadastro);
router.post('/cadastro', autenticacao.cadastrar);
router.get('/login', autenticacao.paginaLogin);
router.post('/login', autenticacao.entrar);
router.post('/logout', exigirLogin, autenticacao.sair);

router.get('/clientes/meu-cadastro', exigirLogin, cliente, clientes.meusDados);
router.post('/clientes/meu-cadastro', exigirLogin, cliente, clientes.atualizar);
router.post('/clientes/excluir', exigirLogin, cliente, clientes.excluir);

router.get('/agentes', exigirLogin, agente, agentes.listar);
router.get('/agentes/meu-cadastro', exigirLogin, agente, agentes.editar);
router.post('/agentes/meu-cadastro', exigirLogin, agente, agentes.atualizar);
router.post('/agentes/excluir', exigirLogin, agente, agentes.excluir);

router.get('/automoveis', exigirLogin, automoveis.listar);
router.get('/automoveis/novo', exigirLogin, agente, automoveis.novo);
router.post('/automoveis', exigirLogin, agente, automoveis.criar);
router.get('/automoveis/:id/editar', exigirLogin, agente, automoveis.editar);
router.post('/automoveis/:id/editar', exigirLogin, agente, automoveis.atualizar);
router.post('/automoveis/:id/excluir', exigirLogin, agente, automoveis.excluir);

router.get('/pedidos', exigirLogin, pedidos.listar);
router.get('/pedidos/novo', exigirLogin, cliente, pedidos.novo);
router.post('/pedidos', exigirLogin, cliente, pedidos.criar);
router.get('/pedidos/:id', exigirLogin, pedidos.detalhes);
router.get('/pedidos/:id/editar', exigirLogin, cliente, pedidos.editar);
router.post('/pedidos/:id/editar', exigirLogin, cliente, pedidos.atualizar);
router.post('/pedidos/:id/cancelar', exigirLogin, cliente, pedidos.cancelar);
router.post('/pedidos/:id/avaliar', exigirLogin, agente, pedidos.avaliar);
router.post('/pedidos/:id/executar', exigirLogin, agente, pedidos.executar);

router.get('/contratos', exigirLogin, agente, exigirBanco, contratos.listar);
router.get('/contratos/novo', exigirLogin, agente, exigirBanco, contratos.novo);
router.post('/contratos', exigirLogin, agente, exigirBanco, contratos.criar);
router.get('/contratos/:id/editar', exigirLogin, agente, exigirBanco, contratos.editar);
router.post('/contratos/:id/editar', exigirLogin, agente, exigirBanco, contratos.atualizar);
router.post('/contratos/:id/excluir', exigirLogin, agente, exigirBanco, contratos.excluir);

module.exports = router;
