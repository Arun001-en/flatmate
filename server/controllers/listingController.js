import Listing from '../models/Listing.js';

// Only these fields can come from the request body.
// owner, verified, rating etc. can never be faked by the client.
const EDITABLE = [
  'title', 'type', 'bhk', 'rent', 'deposit', 'area', 'address',
  'availableBeds', 'genderPreference', 'furnished', 'coordinates',
  'images', 'amenities', 'nearbyColleges', 'nearbyMetro', 'aiSummary',
];

const pick = (obj, keys) =>
  Object.fromEntries(keys.filter((k) => obj[k] !== undefined).map((k) => [k, obj[k]]));

const canManage = (listing, user) =>
  user.role === 'admin' || String(listing.owner) === String(user._id);

export async function getListings(req, res) {
  try {
    const { area, bhk, gender, maxRent, college } = req.query;
    const query = {};

    if (area) query.area = new RegExp(area, 'i');
    if (bhk && bhk !== 'All') query.bhk = bhk;
    if (gender && gender !== 'Any') {
      query.$or = [{ genderPreference: 'Any' }, { genderPreference: gender }];
    }
    if (maxRent) query.rent = { $lte: Number(maxRent) };

    let items = await Listing.find(query).sort({ createdAt: -1 });

    if (college) {
      const c = college.toLowerCase();
      items = items.filter(
        (item) =>
          item.nearbyColleges.some((n) => n.name?.toLowerCase().includes(c)) ||
          item.area.toLowerCase().includes(c)
      );
    }

    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Logged-in owner sees only their own properties
export async function getMyListings(req, res) {
  try {
    const items = await Listing.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getListingById(req, res) {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ error: 'Property listing not found' });
    res.json(listing);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function createListing(req, res) {
  try {
    const listing = await Listing.create({
      ...pick(req.body, EDITABLE),
      owner: req.user._id,
      ownerName: req.user.name,
      ownerPhone: req.user.phone || '',
      ownerAvatar: req.user.avatar || '',
    });
    res.status(201).json(listing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateListing(req, res) {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ error: 'Listing not found' });
    if (!canManage(listing, req.user)) {
      return res.status(403).json({ error: 'You can only edit your own listings' });
    }

    Object.assign(listing, pick(req.body, EDITABLE));
    await listing.save();
    res.json(listing);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteListing(req, res) {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ error: 'Listing not found' });
    if (!canManage(listing, req.user)) {
      return res.status(403).json({ error: 'You can only delete your own listings' });
    }

    await listing.deleteOne();
    res.json({ success: true, message: 'Property listing deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function toggleApproveListing(req, res) {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ error: 'Listing not found' });
    listing.verified = !listing.verified;
    await listing.save();
    res.json(listing);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}