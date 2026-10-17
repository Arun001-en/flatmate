export const GREATER_NOIDA_COLLEGES = [
  { id: 'galgotias', name: 'Galgotias University', area: 'Knowledge Park III', lat: 28.4552, lng: 77.5028 },
  { id: 'sharda', name: 'Sharda University', area: 'Knowledge Park III', lat: 28.4619, lng: 77.4984 },
  { id: 'bennett', name: 'Bennett University', area: 'Tech Zone 4', lat: 28.4590, lng: 77.5273 },
  { id: 'gniot', name: 'GNIOT Group of Institutions', area: 'Knowledge Park II', lat: 28.4682, lng: 77.4921 },
  { id: 'glbajaj', name: 'GL Bajaj Institute of Tech', area: 'Knowledge Park II', lat: 28.4655, lng: 77.4905 },
];

export const METRO_STATIONS = [
  { name: 'Knowledge Park II Metro', line: 'Aqua Line', lat: 28.4670, lng: 77.4910 },
  { name: 'Pari Chowk Metro', line: 'Aqua Line', lat: 28.4689, lng: 77.5144 },
  { name: 'Delta 1 Metro', line: 'Aqua Line', lat: 28.4830, lng: 77.5180 },
  { name: 'Alpha 1 Metro', line: 'Aqua Line', lat: 28.4750, lng: 77.5090 },
];

export const MOCK_LISTINGS = [
  {
    id: 'prop-101',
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
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['High-speed WiFi', 'AC in all rooms', '100% Power Backup', 'Modular Kitchen', 'Washing Machine', 'Housekeeping', '24/7 Security'],
    ownerName: 'Vikram Singh',
    ownerRole: 'Flat Owner',
    ownerPhone: '+91 98765 43210',
    ownerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    nearbyColleges: [
      { name: 'Galgotias University', distance: '0.8 km' },
      { name: 'Sharda University', distance: '1.2 km' }
    ],
    nearbyMetro: 'Knowledge Park II (1.5 km)',
    aiSummary: 'Ideal for Galgotias & Sharda students. High-speed 300Mbps fiber internet, full power backup, zero landlord disturbance.'
  },
  {
    id: 'prop-102',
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
    id: 'prop-103',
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
      'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Clubhouse Gym', 'Swimming Pool', 'EV Charging', 'Covered Parking', 'Gated Community', 'Balcony View'],
    ownerName: 'Amit Verma',
    ownerRole: 'Flat Owner',
    ownerPhone: '+91 99900 11223',
    ownerAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    nearbyColleges: [
      { name: 'Bennett University', distance: '1.1 km' }
    ],
    nearbyMetro: 'Noida Sec 52 Metro Connect (12 min drive)',
    aiSummary: 'Spacious high-rise flat ideal for IT professionals working in Tech Park & Bennett students seeking tranquility.'
  },
  {
    id: 'prop-104',
    title: 'Budget Friendly Room near Pari Chowk Metro',
    type: 'Flat Share',
    bhk: '3 BHK',
    rent: 7500,
    deposit: 7500,
    area: 'Pari Chowk / Delta 1',
    address: 'Block A, Delta 1 Sector, Near Pari Chowk Metro, Greater Noida',
    availableBeds: 1,
    genderPreference: 'Boys',
    furnished: 'Semi-Furnished',
    rating: 4.5,
    reviewsCount: 11,
    verified: false,
    coordinates: { lat: 28.4700, lng: 77.5130 },
    images: [
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80'
    ],
    amenities: ['Geyser', 'Cooler', 'RO Water', 'Parking Space', 'Close to Market'],
    ownerName: 'Rajesh Kumar',
    ownerRole: 'Property Owner',
    ownerPhone: '+91 97171 88990',
    ownerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    nearbyColleges: [
      { name: 'Galgotias University', distance: '3.2 km' },
      { name: 'Sharda University', distance: '2.8 km' }
    ],
    nearbyMetro: 'Pari Chowk Metro (300m)',
    aiSummary: 'Great value for students on a budget. Direct 2-minute walk to Pari Chowk Metro Station.'
  }
];

export const MOCK_ROOMMATES = [
  {
    id: 'user-201',
    name: 'Aarav Sharma',
    age: 21,
    gender: 'Male',
    occupation: 'Student (3rd Year CSE)',
    organization: 'Galgotias University',
    budget: 9000,
    preferredArea: 'Knowledge Park III',
    moveInDate: '2026-08-01',
    languages: ['English', 'Hindi'],
    bio: 'Tech enthusiast, loves building AI tools, plays badminton on weekends. Looking for a quiet, clean roomie near KP 3.',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
    verified: true,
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
    id: 'user-202',
    name: 'Priya Malhotra',
    age: 23,
    gender: 'Female',
    occupation: 'Software Engineer',
    organization: 'Tech Mahindra, Greater Noida',
    budget: 12000,
    preferredArea: 'Knowledge Park II / Pari Chowk',
    moveInDate: '2026-08-05',
    languages: ['English', 'Hindi', 'Punjabi'],
    bio: 'UI/UX designer turned dev. Early riser, coffee addict, keep room tidy. Prefer non-smoking female flatmates.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
    verified: true,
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
    id: 'user-203',
    name: 'Rohan Verma',
    age: 20,
    gender: 'Male',
    occupation: 'MBBS Student',
    organization: 'Sharda University',
    budget: 10500,
    preferredArea: 'Knowledge Park III',
    moveInDate: '2026-08-10',
    languages: ['English', 'Hindi'],
    bio: '2nd year medical student. Need intense study hours but love jamming guitar during chill weekend evenings.',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
    verified: true,
    lifestyle: {
      sleepSchedule: 'Night Owl',
      smoking: 'No',
      drinking: 'Occasionally',
      pets: 'Yes',
      cleanliness: 4,
      foodPreference: 'Non-Veg',
      noisePreference: 'Moderate',
      guests: 'Occasionally',
      workingStyle: 'Office'
    }
  },
  {
    id: 'user-204',
    name: 'Ananya Gupta',
    age: 22,
    gender: 'Female',
    occupation: 'B.Tech Biotech Student',
    organization: 'Bennett University',
    budget: 11000,
    preferredArea: 'Tech Zone 4',
    moveInDate: '2026-08-01',
    languages: ['English', 'Hindi', 'Bengali'],
    bio: 'Loves plant parenting, baking, and indie pop. Looking for a friendly flatmate to share a 2BHK flat near Bennett.',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
    verified: true,
    lifestyle: {
      sleepSchedule: 'Early Sleeper',
      smoking: 'No',
      drinking: 'Never',
      pets: 'Yes',
      cleanliness: 5,
      foodPreference: 'Veg',
      noisePreference: 'Silent',
      guests: 'Occasionally',
      workingStyle: 'Hybrid'
    }
  },
  {
    id: 'user-205',
    name: 'Kabir Singh',
    age: 24,
    gender: 'Male',
    occupation: 'Data Analyst',
    organization: 'HCL Technologies',
    budget: 13000,
    preferredArea: 'Sector 150 / Delta 1',
    moveInDate: '2026-08-15',
    languages: ['English', 'Hindi'],
    bio: 'Fitness fanatic, working professional. Cook my own meals. Need a clean environment with fast internet.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    verified: true,
    lifestyle: {
      sleepSchedule: 'Early Sleeper',
      smoking: 'No',
      drinking: 'Never',
      pets: 'No',
      cleanliness: 5,
      foodPreference: 'Veg',
      noisePreference: 'Silent',
      guests: 'Never',
      workingStyle: 'Office'
    }
  }
];

export const INITIAL_MESSAGES = [
  {
    id: 'msg-1',
    senderId: 'user-201',
    receiverId: 'current-user',
    text: 'Hey! Saw your profile on FlatMate. Are you still looking for a flat in Knowledge Park III?',
    timestamp: '10:30 AM',
    isRead: true
  },
  {
    id: 'msg-2',
    senderId: 'current-user',
    receiverId: 'user-201',
    text: 'Hey Aarav! Yes, looking for a place near Galgotias. Your AI match score was 94%!',
    timestamp: '10:32 AM',
    isRead: true
  },
  {
    id: 'msg-3',
    senderId: 'user-201',
    receiverId: 'current-user',
    text: 'Awesome! I checked out Stellar Mi City 3BHK flat. Shall we visit together this weekend?',
    timestamp: '10:35 AM',
    isRead: false
  }
];

export const MOCK_ADMIN_STATS = {
  totalUsers: 1420,
  activeListings: 385,
  matchesMade: 2940,
  messagesSent: 18450,
  pendingApprovals: 8,
  flaggedReports: 3,
  monthlyRevenue: '₹1,84,500'
};
