const mongoose = require('mongoose');

const automovelSchema = new mongoose.Schema({
    marca: { type: String, required: true, trim: true },
    modelo: { type: String, required: true, trim: true },
    ano: { type: Number, required: true, min: 1900 },
    placa: { type: String, required: true, unique: true, uppercase: true, trim: true },
    matricula: { type: String, required: true, unique: true, trim: true },
    proprietarioTipo: { type: String, enum: ['cliente', 'empresa', 'banco'], required: true },
    proprietario: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Automovel', automovelSchema);
