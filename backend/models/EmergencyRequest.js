const mongoose = require('mongoose');

const emergencyRequestSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
      type: String,
      enum: ['labor', 'bleeding', 'fall', 'preeclampsia', 'general'],
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'in_transit', 'resolved', 'cancelled'],
      default: 'pending',
    },
    location: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
      address: { type: String },
    },
    description: { type: String },
    // Responders (midwives, ambulances)
    responders: [
      {
        responder: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        assignedAt: { type: Date, default: Date.now },
        estimatedArrival: { type: Date },
        status: { type: String, enum: ['assigned', 'en_route', 'arrived'] },
      },
    ],
    resolvedAt: { type: Date },
    notes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('EmergencyRequest', emergencyRequestSchema);
