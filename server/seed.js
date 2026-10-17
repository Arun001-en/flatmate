import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Listing from './models/Listing.js';
import Message from './models/Message.js';
import Review from './models/Review.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/flatmate_db';

const MOCK_LISTINGS = [
  {
    title: 'Modern 3BHK Shared Flat near Galgotias & Sharda',
    type: 'Flat Share',
    bhk: '3 BHK',
    rent: 9500,
    deposit: 9500,
    area: 'Knowledge Park III',
    address: 'Block C, Stellar Mi City, Knowledge Park III, Greater Noida',
    availableBeds: 2,
    genderPreference: 'Boys',
    furnished: 'Fully Furnished',
    rating: 4.8,
    reviewsCount: 14,
    verified: true,
    coordinates: { lat: 28.4578, lng: 77.5005 },
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['High-speed WiFi', 'AC in all rooms', '100% Power Backup', 'Modular Kitchen', 'Housekeeping', '24/7 Security'],
    ownerName: 'Vikram Singh',
    ownerRole: 'Flat Owner',
    ownerPhone: '+91 98765 43210',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    nearbyColleges: [
      { name: 'Galgotias University', distance: '0.8 km' },
      { name: 'Sharda University', distance: '1.2 km' }
    ],
    nearbyMetro: 'Knowledge Park II (1.5 km)',
    aiSummary: 'Ideal for Galgotias & Sharda students. High-speed fiber internet, full power backup, zero landlord disturbance.'
  },
  {
    title: 'Luxury Girls PG with Food & Housekeeping',
    type: 'PG / Co-Living',
    bhk: 'Single & Twin Sharing',
    rent: 11000,
    deposit: 11000,
    area: 'Knowledge Park II',
    address: 'Plot 14, Near GNIOT Circle, Knowledge Park II, Greater Noida',
    availableBeds: 3,
    genderPreference: 'Girls',
    furnished: 'Fully Furnished',
    rating: 4.9,
    reviewsCount: 22,
    verified: true,
    coordinates: { lat: 28.4675, lng: 77.4915 },
    images: [
      'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['3 Times Hygienic Meal', 'Biometric Security', 'Study Lounge', 'Attach Bathroom', 'RO Water', 'Laundry Service'],
    ownerName: 'Sunita Sharma',
    ownerRole: 'PG Owner',
    ownerPhone: '+91 98112 33445',
    ownerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    nearbyColleges: [
      { name: 'GNIOT', distance: '0.3 km' },
      { name: 'GL Bajaj', distance: '0.6 km' }
    ],
    nearbyMetro: 'Knowledge Park II Metro (400m)',
    aiSummary: 'Safe, premium girls accommodation right next to GNIOT & GL Bajaj. Includes 4 meals/day and study lounge.'
  },
  {
    title: 'Sleek 2BHK Apartment for Tech Professionals',
    type: 'Flat Share',
    bhk: '2 BHK',
    rent: 13500,
    deposit: 15000,
    area: 'Tech Zone 4',
    address: 'Tower 4, Gaur City 2, Tech Zone 4, Greater Noida West',
    availableBeds: 1,
    genderPreference: 'Any',
    furnished: 'Semi-Furnished',
    rating: 4.7,
    reviewsCount: 9,
    verified: true,
    coordinates: { lat: 28.4600, lng: 77.5250 },
    images: [
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['Clubhouse Gym', 'Swimming Pool', 'EV Charging', 'Covered Parking', 'Gated Community'],
    ownerName: 'Amit Verma',
    ownerRole: 'Flat Owner',
    ownerPhone: '+91 99900 11223',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    nearbyColleges: [
      { name: 'Bennett University', distance: '1.1 km' }
    ],
    nearbyMetro: 'Noida Sec 52 Metro Connect (12 min drive)',
    aiSummary: 'Spacious high-rise flat ideal for IT professionals working in Tech Park & Bennett students.'
  }
];

const MOCK_USERS = [
  {
    name: 'Aarav Sharma',
    email: 'aarav@galgotias.edu',
    password: 'password123',
    role: 'user',
    userType: 'Student',
    age: 21,
    gender: 'Male',
    occupation: 'Student (3rd Year CSE)',
    organization: 'Galgotias University',
    budget: 9000,
    preferredArea: 'Knowledge Park III',
    moveInDate: '2026-08-01',
    bio: 'Tech enthusiast, building AI tools. Looking for a quiet, clean roomie near KP 3.',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
    lifestyle: {
      sleepSchedule: 'Night Owl',
      smoking: 'No',
      drinking: 'Never',
      pets: 'No',
      cleanliness: 4,
      foodPreference: 'Veg',
      noisePreference: 'Moderate',
      guests: 'Occasionally',
      workingStyle: 'Hybrid'
    }
  },
  {
    name: 'Priya Malhotra',
    email: 'priya@techm.com',
    password: 'password123',
    role: 'user',
    userType: 'Working Professional',
    age: 23,
    gender: 'Female',
    occupation: 'Software Engineer',
    organization: 'Tech Mahindra',
    budget: 12000,
    preferredArea: 'Knowledge Park II',
    moveInDate: '2026-08-05',
    bio: 'Early riser, coffee addict, keep room tidy. Prefer non-smoking female flatmates.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
    lifestyle: {
      sleepSchedule: 'Early Sleeper',
      smoking: 'No',
      drinking: 'Occasionally',
      pets: 'No',
      cleanliness: 5,
      foodPreference: 'Veg',
      noisePreference: 'Silent',
      guests: 'Never',
      workingStyle: 'Remote'
    }
  },
  {
    name: 'FlatMate Admin',
    email: 'admin@flatmate.in',
    password: 'adminpassword123',
    role: 'admin',
    userType: 'Platform Admin',
    age: 28,
    gender: 'Male',
    occupation: 'System Moderator',
    organization: 'FlatMate HQ'
  }
];

async function seedDatabase() {
  try {
    console.log(`📡 Connecting to MongoDB at: ${MONGODB_URI}`);
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB.');

    // Clear existing data
    await Listing.deleteMany({});
    await User.deleteMany({});
    await Message.deleteMany({});
    await Review.deleteMany({});
    console.log('🧹 Cleared existing database collections.');

    // Seed Users & Listings
    await Listing.insertMany(MOCK_LISTINGS);
    console.log(`🏠 Seeded ${MOCK_LISTINGS.length} accommodation listings.`);

    for (const u of MOCK_USERS) {
      const user = new User(u);
      await user.save();
    }
    console.log(`👤 Seeded ${MOCK_USERS.length} user profiles.`);

    console.log('🎉 Database seeding completed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
}

seedDatabase();
