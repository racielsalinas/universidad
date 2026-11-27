const mongoose = require('mongoose');
const HorarioSchema = new mongoose.Schema({
  grupo: { type: String, required: true, unique: true },
  periodo: String,
  semilla: Number,
  sesiones: [{ _id: false, dia: Number, inicio: Number, fin: Number, clave: String, materia: String, profesor: String, aula: String }]
}, { versionKey: false, collection: 'horarios' });
module.exports = mongoose.model('Horario', HorarioSchema);