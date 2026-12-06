const mongoose = require('mongoose');

const pedidoSchema = new mongoose.Schema({
    cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    automovel: { type: mongoose.Schema.Types.ObjectId, ref: 'Automovel', required: true },
    inicio: { type: Date, required: true },
    fim: { type: Date, required: true },
    dataCriacao: { type: Date, default: Date.now },
    status: {
        type: String,
        enum: ['Em análise', 'Aprovado', 'Reprovado', 'Cancelado', 'Contrato em execução'],
        default: 'Em análise'
    },
    avaliacao: {
        agente: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario' },
        data: Date,
        parecer: { type: String, enum: ['aprovado', 'reprovado'] },
        justificativa: String
    }
}, { timestamps: true });

module.exports = mongoose.model('Pedido', pedidoSchema);
