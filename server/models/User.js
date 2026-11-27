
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
  name: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    default: ''
  },

  role: {
    type: String,
    enum: ['user', 'owner', 'admin', 'guest'],
    default: 'user'
  },

  userType: { type: String, default: '' },
  age: { type: Number, default: undefined },
  gender: { type: String, default: '' },
  occupation: { type: String, default: '' },
  organization: { type: String, default: '' },
  budget: { type: Number, default: 0 },
  preferredArea: { type: String, default: '' },
  moveInDate: { type: String, default: '' },

  languages: [{
    type: String
  }],

  bio: {
    type: String,
    default: ''
  },

  avatar: {
    type: String,
    default: ''
  },

  verified: {
    type: Boolean,
    default: false
  },

  lifestyle: {
    type: lifestyleSchema,
    default: () => ({})
  },

  savedListings: [{
    type: String
  }],

  savedRoommates: [{
    type: String
  }]

}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compare entered password with hashed password
userSchema.methods.comparePassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.models.User ||
  mongoose.model('User', userSchema);
