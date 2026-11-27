const mongoose = require('mongoose');
const GrupoSchema = new mongoose.Schema({
  codigo: { type: String, required: true, unique: true },
  carrera: String,
  cuatrimestre: String,
  periodo: String,
  tutor: String,
  capacidad: { type: Number, default: 35 },
  materias: [{ _id: false, clave: String, nombre: String, horas: Number, profesor: String, ingles: Boolean }]
}, { versionKey: false, collection: 'grupos' });
module.exports = mongoose.model('Grupo', GrupoSchema);