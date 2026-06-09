const mongoose = require('mongoose');

const pregnancySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    dueDate: { type: Date, required: true },
    lastMenstrualPeriod: { type: Date },
    currentWeek: { type: Number, min: 1, max: 42 },
    // Checkups
    checkups: [
      {
        date: { type: Date, required: true },
        type: { type: String, enum: ['antenatal', 'ultrasound', 'blood_test', 'general'] },
        notes: { type: String },
        provider: { type: String },
        completed: { type: Boolean, default: false },
      },
    ],
    // Symptoms log
    symptoms: [
      {
        date: { type: Date, default: Date.now },
        description: { type: String },
        severity: { type: String, enum: ['mild', 'moderate', 'severe'] },
      },
    ],
    // Emergency contacts
    emergencyContacts: [
      {
        name: { type: String },
        phone: { type: String },
        relation: { type: String },
      },
    ],
    midwife: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    isActive: { type: Boolean, default: true },
    notes: { type: String },
  },
  { timestamps: true }
);

// Virtual: compute current week
pregnancySchema.virtual('weeksPregnant').get(function () {
  if (!this.lastMenstrualPeriod) return null;
  const msPerWeek = 7 * 24 * 60 * 60 * 1000;
  return Math.floor((Date.now() - this.lastMenstrualPeriod.getTime()) / msPerWeek);
});

pregnancySchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Pregnancy', pregnancySchema);
