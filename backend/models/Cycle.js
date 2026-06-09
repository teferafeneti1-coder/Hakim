const mongoose = require('mongoose');

const cycleSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    periodLength: { type: Number }, // days
    cycleLength: { type: Number, default: 28 }, // days
    // Symptoms per day
    symptoms: [
      {
        date: { type: Date },
        mood: {
          type: String,
          enum: ['happy', 'sad', 'anxious', 'irritable', 'calm', 'energetic', 'fatigued'],
        },
        flow: { type: String, enum: ['spotting', 'light', 'medium', 'heavy'] },
        pain: { type: Number, min: 0, max: 10 }, // pain scale
        notes: { type: String },
        symptoms: [{ type: String }], // bloating, headache, cramps, etc.
      },
    ],
    // Ovulation window
    ovulationDate: { type: Date },
    fertileWindowStart: { type: Date },
    fertileWindowEnd: { type: Date },
    notes: { type: String },
  },
  { timestamps: true }
);

// Auto-calculate ovulation if cycleLength & startDate present
cycleSchema.pre('save', function (next) {
  if (this.startDate && this.cycleLength) {
    const ovulationOffset = this.cycleLength - 14;
    this.ovulationDate = new Date(
      this.startDate.getTime() + ovulationOffset * 24 * 60 * 60 * 1000
    );
    this.fertileWindowStart = new Date(
      this.ovulationDate.getTime() - 5 * 24 * 60 * 60 * 1000
    );
    this.fertileWindowEnd = new Date(
      this.ovulationDate.getTime() + 1 * 24 * 60 * 60 * 1000
    );
  }
  next();
});

module.exports = mongoose.model('Cycle', cycleSchema);
