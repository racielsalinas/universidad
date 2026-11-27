const mongoose = require('mongoose');
const ActividadSchema = new mongoose.Schema({
  fecha: { type: Date, default: Date.now },
  usuario: { type: String, default: 'Administrador' },
  accion: String,        // REGISTRO, EDICION, INSCRIPCION, CALIFICACION, ELIMINACION, HORARIOS, ASIGNACION
  entidad: String,
  entidadId: String,
  descripcion: String
}, { versionKey: false, collection: 'historial' });
module.exports = mongoose.model('Actividad', ActividadSchema);