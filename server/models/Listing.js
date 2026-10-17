import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema({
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
  rating: { type: Number, default: 4.8 },
  reviewsCount: { type: Number, default: 1 },
  verified: { type: Boolean, default: true },
  coordinates: {
    lat: { type: Number, default: 28.4578 },
    lng: { type: Number, default: 77.5005 }
  },
  images: [{ type: String }],
  amenities: [{ type: String }],
  ownerName: { type: String, required: true },
  ownerRole: { type: String, default: 'Flat Owner' },
  ownerPhone: { type: String, default: '+91 98765 43210' },
  ownerAvatar: { type: String, default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80' },
  nearbyColleges: [{
    name: String,
    distance: String
  }],
  nearbyMetro: { type: String, default: 'Knowledge Park II Metro (1.2 km)' },
  aiSummary: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.models.Listing || mongoose.model('Listing', listingSchema);
