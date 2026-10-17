import Listing from '../models/Listing.js';

export async function getListings(req, res) {
  try {
    const { area, bhk, gender, maxRent, college } = req.query;
    let query = {};

    if (area) query.area = new RegExp(area, 'i');
    if (bhk && bhk !== 'All') query.bhk = bhk;
    if (gender && gender !== 'Any') {
      query.$or = [{ genderPreference: 'Any' }, { genderPreference: gender }];
    }
    if (maxRent) query.rent = { $lte: Number(maxRent) };

    let items = await Listing.find(query).sort({ createdAt: -1 });

    if (college) {
      items = items.filter(item => 
        item.nearbyColleges.some(c => c.name.toLowerCase().includes(college.toLowerCase())) ||
        item.area.toLowerCase().includes(college.toLowerCase())
      );
    }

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
    const listing = new Listing({
      ...req.body,
      verified: true
    });
    await listing.save();
    res.status(201).json(listing);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function deleteListing(req, res) {
  try {
    await Listing.findByIdAndDelete(req.params.id);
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
