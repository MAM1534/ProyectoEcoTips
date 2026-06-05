const mongoose = require('mongoose');

const tipSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  descripcion: { type: String, required: true },
  categoria: {
    type: String,
    enum: ['alimentacion', 'energia', 'transporte', 'residuos', 'agua'],
    required: true
  },
  autor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  likes: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Tip', tipSchema);
