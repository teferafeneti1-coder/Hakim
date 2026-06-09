const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    phone: { type: String },
    role: { type: String, enum: ['user', 'admin', 'midwife'], default: 'user' },
    // Profile
    dateOfBirth: { type: Date },
    skinType: { type: String, enum: ['oily', 'dry', 'combination', 'normal', 'sensitive'] },
    location: {
      lat: { type: Number },
      lng: { type: Number },
      region: { type: String },
    },
    // Health
    isPregnant: { type: Boolean, default: false },
    profileComplete: { type: Boolean, default: false },
    avatar: { type: String },
  },
  { timestamps: true }
);

// Hash password before save
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
