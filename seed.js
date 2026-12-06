require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Usuario = require('./models/Usuario');
const Automovel = require('./models/Automovel');
const Pedido = require('./models/Pedido');
const ContratoCredito = require('./models/ContratoCredito');

async function popularBanco() {
    const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/aluguel_automoveis';
    await mongoose.connect(uri);
    const quantidade = await Promise.all([
        Usuario.countDocuments(), Automovel.countDocuments(), Pedido.countDocuments(), ContratoCredito.countDocuments()
    ]);
    if (quantidade.some((total) => total > 0)) {
        console.log('O banco já possui dados. Nenhuma alteração foi feita.');
        await mongoose.disconnect();
        return;
    }
    const senha = await bcrypt.hash('Teste1234', 10);
    const cliente = await Usuario.create({ perfil: 'cliente', nome: 'Marina Oliveira', email: 'cliente@exemplo.test', senha, cpf: '00000000001', rg: 'MG123456', endereco: 'Rua das Palmeiras, 120', profissao: 'Analista', vinculos: [{ empregador: 'Empresa Exemplo', rendimento: 4500 }] });
    const empresa = await Usuario.create({ perfil: 'agente', nome: 'Empresa de demonstração', email: 'empresa@exemplo.test', senha, cnpj: '00000000000191', endereco: 'Av. Central, 500', tipoAgente: 'empresa' });
    const banco = await Usuario.create({ perfil: 'agente', nome: 'Banco Exemplo', email: 'banco@exemplo.test', senha, cnpj: '00000000000272', endereco: 'Praça da República, 10', tipoAgente: 'banco' });
    const carro = await Automovel.create({ marca: 'Toyota', modelo: 'Corolla', ano: 2023, placa: 'ABC1D23', matricula: 'VIA-001', proprietarioTipo: 'empresa', proprietario: empresa._id });
    const carroCliente = await Automovel.create({ marca: 'Honda', modelo: 'City', ano: 2022, placa: 'DEF4G56', matricula: 'VIA-002', proprietarioTipo: 'cliente', proprietario: cliente._id });
    await Pedido.create({ cliente: cliente._id, automovel: carro._id, inicio: new Date('2027-01-10'), fim: new Date('2027-01-15') });
    const aprovado = await Pedido.create({
        cliente: cliente._id, automovel: carroCliente._id, inicio: new Date('2027-02-01'), fim: new Date('2027-02-03'), status: 'Aprovado',
        avaliacao: { agente: banco._id, data: new Date(), parecer: 'aprovado', justificativa: 'Rendimento compatível com a solicitação de demonstração.' }
    });
    await ContratoCredito.create({ pedido: aprovado._id, banco: banco._id, valor: 12000, prazo: 12, situacao: 'Ativo' });
    aprovado.status = 'Contrato em execução';
    await aprovado.save();
    console.log('Dados de demonstração criados.');
    console.log('Cliente: cliente@exemplo.test / Teste1234');
    console.log('Agente empresa: empresa@exemplo.test / Teste1234');
    console.log('Agente banco: banco@exemplo.test / Teste1234');
    await mongoose.disconnect();
}

popularBanco().catch((erro) => {
    console.error('Não foi possível popular o banco:', erro.message);
    process.exit(1);
});
