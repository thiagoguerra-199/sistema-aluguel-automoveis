require('dotenv').config();

const express = require('express');
const session = require('express-session');
const mongoose = require('mongoose');
const path = require('path');
const rotas = require('./routes');

const app = express();
const porta = process.env.PORT || 3000;
const banco = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/aluguel_automoveis';

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
    secret: process.env.SESSION_SECRET || 'aluguel-automoveis-chave-local',
    resave: false,
    saveUninitialized: false
}));
app.use((req, res, next) => {
    res.locals.usuario = req.session.usuario;
    res.locals.mensagem = req.session.mensagem;
    delete req.session.mensagem;
    next();
});
app.use(rotas);
app.use((req, res) => res.status(404).render('erro', { mensagem: 'Página não encontrada.' }));
app.use((erro, req, res, next) => {
    console.error(erro.message);
    res.status(500).render('erro', { mensagem: 'Não foi possível concluir a operação.' });
});

mongoose.connect(banco)
    .then(() => app.listen(porta, () => console.log(`Aluguel de Automóveis aberto em http://localhost:${porta}`)))
    .catch(erro => {
        console.error('Não foi possível conectar ao MongoDB:', erro.message);
        process.exit(1);
    });
