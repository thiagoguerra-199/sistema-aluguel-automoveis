const mongoose = require('mongoose');

const vinculoSchema = new mongoose.Schema({
    empregador: { type: String, required: true, trim: true },
    rendimento: { type: Number, required: true, min: 0 }
}, { _id: false });

const usuarioSchema = new mongoose.Schema({
    perfil: { type: String, enum: ['cliente', 'agente'], required: true },
    nome: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    senha: { type: String, required: true },
    cpf: { type: String, unique: true, sparse: true, trim: true },
    rg: { type: String, trim: true },
    endereco: { type: String, trim: true },
    profissao: { type: String, trim: true },
    vinculos: {
        type: [vinculoSchema],
        validate: lista => lista.length <= 3
    },
    cnpj: { type: String, unique: true, sparse: true, trim: true },
    tipoAgente: { type: String, enum: ['empresa', 'banco'] }
}, { timestamps: true });

module.exports = mongoose.model('Usuario', usuarioSchema);
