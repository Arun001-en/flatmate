import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },

  title: { type: String, required: true },
  type: { type: String, default: 'Flat Share' },
  bhk: { type: String, default: '3 BHK' },
  rent: { type: Number, required: true },
  deposit: { type: Number, required: true },
  area: { type: String, required: true },
  address: { type: String, required: true },
  availableBeds: { type: Number, default: 1 },
  genderPreference: { type: String, default: 'Any' },
  furnished: { type: String, default: 'Fully Furnished' },

  rating: { type: Number, default: 0 },
  reviewsCount: { type: Number, default: 0 },
  verified: { type: Boolean, default: false },

  coordinates: {
    lat: { type: Number, default: 28.4578 },
    lng: { type: Number, default: 77.5005 }
  },
  images: [{ type: String }],
  amenities: [{ type: String }],

  // Filled automatically from the logged-in owner's profile
  ownerName: { type: String, default: '' },
  ownerRole: { type: String, default: 'Property Owner' },
  ownerPhone: { type: String, default: '' },
  ownerAvatar: { type: String, default: '' },

  nearbyColleges: [{ name: String, distance: String }],
  nearbyMetro: { type: String, default: '' },
  aiSummary: { type: String, default: '' }
}, { timestamps: true, toJSON: { virtuals: true } });

export default mongoose.models.Listing || mongoose.model('Listing', listingSchema);