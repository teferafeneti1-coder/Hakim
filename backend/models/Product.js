const mongoose = require('mongoose');

const ingredientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  ewgScore: { type: Number, min: 1, max: 10 }, // Environmental Working Group score
  concern: { type: String, enum: ['low', 'moderate', 'high'] },
  description: { type: String },
  isHarmful: { type: Boolean, default: false },
  aliases: [{ type: String }],
});

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, required: true },
    barcode: { type: String, unique: true, sparse: true },
    category: {
      type: String,
      enum: ['moisturizer', 'cleanser', 'sunscreen', 'serum', 'makeup', 'hair', 'body', 'other'],
    },
    image: { type: String },
    ingredients: [ingredientSchema],
    overallScore: { type: Number, min: 0, max: 100 }, // safety score
    safeForPregnancy: { type: Boolean },
    safeForSensitive: { type: Boolean },
    veganFriendly: { type: Boolean },
    crueltyFree: { type: Boolean },
    // User-submitted scan
    submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    verified: { type: Boolean, default: false },
    reviews: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        rating: { type: Number, min: 1, max: 5 },
        comment: { type: String },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

// Auto-compute overall score from ingredients
productSchema.pre('save', function (next) {
  if (this.ingredients && this.ingredients.length > 0) {
    const harmful = this.ingredients.filter((i) => i.isHarmful).length;
    const ratio = harmful / this.ingredients.length;
    this.overallScore = Math.max(0, Math.round((1 - ratio) * 100));
  }
  next();
});

module.exports = mongoose.model('Product', productSchema);
