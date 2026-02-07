// ============================================================
//  FINEXA API — Model de Lançamentos (Mongoose / MongoDB)
// ============================================================

const mongoose = require('mongoose');

const entrySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  type: { type: String, enum: ['gasto', 'entrada'], required: true },
  amount: { type: Number, required: true },
  description: { type: String, required: true },
  cardBrand: { type: String },
  category: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date }
});

entrySchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
  }
});

module.exports = mongoose.model('Entry', entrySchema);
