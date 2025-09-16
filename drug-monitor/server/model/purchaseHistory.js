const mongoose = require('mongoose');
const PurchaseSchema = new mongoose.Schema({
  drugId: { type: mongoose.Schema.Types.ObjectId, ref: 'Drug', required: true },
  drugName: { type: String, required: true },
  card: { type: Number, required: true }, // số vỉ mua
  pack: { type: Number, required: true }, // số hộp mua
  numberOfDays: { type: Number, required: true }, // số ngày mua
  date: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Purchase', PurchaseSchema);