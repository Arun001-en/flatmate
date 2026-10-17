import { useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Building, Plus, CheckCircle, MapPin, ShieldCheck, Image, DollarSign } from 'lucide-react';
import { GREATER_NOIDA_COLLEGES } from '../data/mockData';

export default function AddPropertyPage() {
  const { addListing } = useData();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    type: 'Flat Share',
    bhk: '3 BHK',
    rent: 9000,
    deposit: 9000,
    area: 'Knowledge Park III',
    address: '',
    availableBeds: 2,
    genderPreference: 'Any',
    furnished: 'Fully Furnished',
    amenities: ['High-speed WiFi', 'AC in all rooms', '100% Power Backup', 'Housekeeping'],
    ownerName: user.name || 'Property Owner',
    ownerRole: user.role === 'owner' ? 'Verified PG Owner' : 'Flatmate Host',
    ownerPhone: '+91 98765 43210',
    ownerAvatar: user.avatar,
    image1: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
    image2: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    nearbyCollege: 'Galgotias University',
    collegeDistance: '0.9 km'
  });

  const [submitted, setSubmitted] = useState(false);

  const availableAmenitiesList = [
    'High-speed WiFi', 'AC in all rooms', '100% Power Backup', 'Modular Kitchen', 
    'Washing Machine', 'Housekeeping', '24/7 Security', 'RO Water', 'Attach Bathroom', 'Parking'
  ];

  const handleAmenityToggle = (item) => {
    setForm(prev => ({
      ...prev,
      amenities: prev.amenities.includes(item) 
        ? prev.amenities.filter(a => a !== item)
        : [...prev.amenities, item]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.address) return;

    addListing({
      title: form.title,
      type: form.type,
      bhk: form.bhk,
      rent: Number(form.rent),
      deposit: Number(form.deposit),
      area: form.area,
      address: form.address,
      availableBeds: Number(form.availableBeds),
      genderPreference: form.genderPreference,
      furnished: form.furnished,
      amenities: form.amenities,
      ownerName: form.ownerName,
      ownerRole: form.ownerRole,
      ownerPhone: form.ownerPhone,
      ownerAvatar: form.ownerAvatar,
      images: [form.image1, form.image2].filter(Boolean),
      coordinates: { lat: 28.4578, lng: 77.5005 },
      nearbyColleges: [
        { name: form.nearbyCollege, distance: form.collegeDistance }
      ],
      nearbyMetro: 'Knowledge Park II Metro (1.2 km)',
      aiSummary: `Verified ${form.bhk} stay in ${form.area}. Features ${form.amenities.slice(0, 3).join(', ')}.`
    });

    setSubmitted(true);
    setTimeout(() => {
      navigate('/flats');
    }, 1200);
  };

  return (
    <div style={{ padding: '40px 0 80px' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span className="badge badge-primary" style={{ marginBottom: '8px' }}>
            <Building size={14} /> Property Owner & Flatmate Portal
          </span>
          <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>List Accommodation Requirement / Flat</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
            Connect with verified students and young professionals across Greater Noida.
          </p>
        </div>

        {submitted && (
          <div className="glass-panel" style={{ padding: '16px', background: 'rgba(16,185,129,0.2)', border: '1px solid #10B981', color: '#FFF', textAlign: 'center', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <CheckCircle size={20} color="#34D399" /> Listing published successfully! Redirecting to All Properties...
          </div>
        )}

        <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '32px' }}>
          <h3 style={{ fontSize: '18px', color: '#FF735A', marginBottom: '20px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '10px' }}>
            1. Property Details
          </h3>

          <div className="form-group" style={{ marginBottom: '16px' }}>
            <label className="form-label">Property Title</label>
            <input 
              type="text" 
              className="form-input" 
              value={form.title} 
              onChange={(e) => setForm({ ...form, title: e.target.value })} 
              placeholder="e.g. Premium 3BHK Shared Flat near Galgotias Gate 2"
              required 
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div className="form-group">
              <label className="form-label">Listing Type</label>
              <select className="form-select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option value="Flat Share">Flat Share</option>
                <option value="PG / Co-Living">PG / Co-Living</option>
                <option value="Full Apartment">Full Apartment</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Configuration (BHK)</label>
              <select className="form-select" value={form.bhk} onChange={(e) => setForm({ ...form, bhk: e.target.value })}>
                <option value="1 BHK">1 BHK</option>
                <option value="2 BHK">2 BHK</option>
                <option value="3 BHK">3 BHK</option>
                <option value="Single & Twin Sharing">Single & Twin Sharing PG</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div className="form-group">
              <label className="form-label">Monthly Rent (₹ per bed)</label>
              <input 
                type="number" 
                className="form-input" 
                value={form.rent} 
                onChange={(e) => setForm({ ...form, rent: e.target.value })} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Security Deposit (₹)</label>
              <input 
                type="number" 
                className="form-input" 
                value={form.deposit} 
                onChange={(e) => setForm({ ...form, deposit: e.target.value })} 
                required 
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
            <div className="form-group">
              <label className="form-label">Greater Noida Sector / Area</label>
              <select className="form-select" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })}>
                <option value="Knowledge Park III">Knowledge Park III</option>
                <option value="Knowledge Park II">Knowledge Park II</option>
                <option value="Tech Zone 4">Tech Zone 4</option>
                <option value="Pari Chowk / Delta 1">Pari Chowk / Delta 1</option>
                <option value="Sector 150">Sector 150</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Full Address</label>
              <input 
                type="text" 
                className="form-input" 
                value={form.address} 
                onChange={(e) => setForm({ ...form, address: e.target.value })} 
                placeholder="e.g. Block B, Stellar City, KP 3, Greater Noida"
                required 
              />
            </div>
          </div>

          <h3 style={{ fontSize: '18px', color: '#4ECDC4', marginBottom: '20px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '10px' }}>
            2. Amenities & Rules
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '24px' }}>
            <div className="form-group">
              <label className="form-label">Available Beds</label>
              <input 
                type="number" 
                className="form-input" 
                value={form.availableBeds} 
                onChange={(e) => setForm({ ...form, availableBeds: e.target.value })} 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Gender Preference</label>
              <select className="form-select" value={form.genderPreference} onChange={(e) => setForm({ ...form, genderPreference: e.target.value })}>
                <option value="Any">Any Gender</option>
                <option value="Boys">Boys Only</option>
                <option value="Girls">Girls Only</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Furnishing Status</label>
              <select className="form-select" value={form.furnished} onChange={(e) => setForm({ ...form, furnished: e.target.value })}>
                <option value="Fully Furnished">Fully Furnished</option>
                <option value="Semi-Furnished">Semi-Furnished</option>
                <option value="Unfurnished">Unfurnished</option>
              </select>
            </div>
          </div>

          {/* Amenities checkboxes */}
          <div className="form-group" style={{ marginBottom: '32px' }}>
            <label className="form-label">Select Included Amenities</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px', marginTop: '8px' }}>
              {availableAmenitiesList.map(item => {
                const isSelected = form.amenities.includes(item);
                return (
                  <button
                    type="button"
                    key={item}
                    onClick={() => handleAmenityToggle(item)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: isSelected ? '1px solid #FF5A3C' : '1px solid var(--border-subtle)',
                      background: isSelected ? 'rgba(255,90,60,0.15)' : 'rgba(10,13,20,0.6)',
                      color: isSelected ? '#FFF' : 'var(--text-muted)',
                      fontSize: '13px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <CheckCircle size={14} color={isSelected ? '#FF5A3C' : '#4B5563'} /> {item}
                  </button>
                );
              })}
            </div>
          </div>

          <h3 style={{ fontSize: '18px', color: '#A78BFA', marginBottom: '20px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '10px' }}>
            3. Photos & Contact Info
          </h3>

          <div className="form-group" style={{ marginBottom: '16px' }}>
            <label className="form-label">Main Image URL</label>
            <input 
              type="url" 
              className="form-input" 
              value={form.image1} 
              onChange={(e) => setForm({ ...form, image1: e.target.value })} 
              required 
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
            <div className="form-group">
              <label className="form-label">Contact Person Name</label>
              <input 
                type="text" 
                className="form-input" 
                value={form.ownerName} 
                onChange={(e) => setForm({ ...form, ownerName: e.target.value })} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Contact Phone Number</label>
              <input 
                type="text" 
                className="form-input" 
                value={form.ownerPhone} 
                onChange={(e) => setForm({ ...form, ownerPhone: e.target.value })} 
                required 
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px', fontSize: '16px' }}>
            <Plus size={18} /> Publish Accommodation Listing
          </button>
        </form>
      </div>
    </div>
  );
}
