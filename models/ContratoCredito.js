const mongoose = require('mongoose');

const contratoSchema = new mongoose.Schema({
    pedido: { type: mongoose.Schema.Types.ObjectId, ref: 'Pedido', required: true, unique: true },
    banco: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    valor: { type: Number, required: true, min: 0.01 },
    prazo: { type: Number, required: true, min: 1 },
    situacao: { type: String, enum: ['Ativo', 'Quitado', 'Cancelado'], default: 'Ativo' }
}, { timestamps: true });

module.exports = mongoose.model('ContratoCredito', contratoSchema);
