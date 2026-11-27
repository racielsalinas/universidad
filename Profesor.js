const mongoose = require('mongoose');
const ProfesorSchema = new mongoose.Schema({
  nombre: { type: String, required: true, unique: true },
  especialidad: String,
  activo: { type: Boolean, default: true }
}, { versionKey: false, collection: 'profesores' });
module.exports = mongoose.model('Profesor', ProfesorSchema);