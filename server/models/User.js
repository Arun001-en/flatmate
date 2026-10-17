import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const lifestyleSchema = new mongoose.Schema({
  sleepSchedule: { type: String, default: 'Night Owl' },
  smoking: { type: String, default: 'No' },
  drinking: { type: String, default: 'Never' },
  pets: { type: String, default: 'No' },
  cleanliness: { type: Number, default: 4 },
  foodPreference: { type: String, default: 'Veg' },
  noisePreference: { type: String, default: 'Moderate' },
  guests: { type: String, default: 'Occasionally' },
  workingStyle: { type: String, default: 'Hybrid' }
}, { _id: false });

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'owner', 'admin', 'guest'], default: 'user' },
  userType: { type: String, default: 'Student' },
  age: { type: Number, default: 21 },
  gender: { type: String, default: 'Male' },
  occupation: { type: String, default: 'Student' },
  organization: { type: String, default: 'Galgotias University' },
  budget: { type: Number, default: 9500 },
  preferredArea: { type: String, default: 'Knowledge Park III' },
  moveInDate: { type: String, default: '2026-08-01' },
  languages: [{ type: String }],
  bio: { type: String, default: '' },
  avatar: { type: String, default: '' },
  verified: { type: Boolean, default: true },
  lifestyle: { type: lifestyleSchema, default: () => ({}) },
  savedListings: [{ type: String }],
  savedRoommates: [{ type: String }]
}, { timestamps: true });

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.models.User || mongoose.model('User', userSchema);