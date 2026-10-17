import { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { useSearchParams, Link } from 'react-router-dom';
import ListingCard from '../components/ListingCard';
import { Building, Filter, Layers, ArrowRight, X, Sparkles, MapPin } from 'lucide-react';
import { GREATER_NOIDA_COLLEGES } from '../data/mockData';

export default function FlatListingsPage() {
  const { listings, compareListings, clearCompare } = useData();
  const [searchParams] = useSearchParams();

  const collegeParam = searchParams.get('college') || '';
  const genderParam = searchParams.get('gender') || 'Any';
  const budgetParam = searchParams.get('budget') ? Number(searchParams.get('budget')) : 25000;

  const [areaFilter, setAreaFilter] = useState('');
  const [bhkFilter, setBhkFilter] = useState('All');
  const [genderFilter, setGenderFilter] = useState(genderParam);
  const [maxRent, setMaxRent] = useState(budgetParam);
  const [furnishedFilter, setFurnishedFilter] = useState('All');
  const [collegeFilter, setCollegeFilter] = useState(collegeParam);

  useEffect(() => {
    if (collegeParam) setCollegeFilter(collegeParam);
    if (genderParam) setGenderFilter(genderParam);
    if (budgetParam) setMaxRent(budgetParam);
  }, [collegeParam, genderParam, budgetParam]);

  const filteredListings = listings.filter(item => {
    if (areaFilter && !item.area.toLowerCase().includes(areaFilter.toLowerCase())) return false;
    if (bhkFilter !== 'All' && item.bhk !== bhkFilter) return false;
    if (genderFilter !== 'Any' && item.genderPreference !== 'Any' && item.genderPreference !== genderFilter) return false;
    if (item.rent > maxRent) return false;
    if (furnishedFilter !== 'All' && item.furnished !== furnishedFilter) return false;
    if (collegeFilter) {
      const matchCol = item.nearbyColleges.some(c => c.name.toLowerCase().includes(collegeFilter.toLowerCase()));
      if (!matchCol && !item.area.toLowerCase().includes(collegeFilter.toLowerCase())) return false;
    }
    return true;
  });

  return (
    <div style={{ padding: '40px 0 100px' }}>
      <div className="container">
        {/* Title */}
        <div style={{ marginBottom: '32px' }}>
          <span className="badge badge-primary" style={{ marginBottom: '8px' }}>
            <Building size={14} /> Verified Student Housing & Flatshares
          </span>
          <h1 style={{ fontSize: '32px' }}>Flats & PGs in Greater Noida</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
            Browse verified listings with live Gemini AI summaries & college distance metrics.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="glass-panel" style={{ padding: '20px', marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: '#FF735A', fontWeight: 700, fontSize: '14px' }}>
            <Filter size={16} /> Search & Filter Properties
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">College Proximity</label>
              <select className="form-select" value={collegeFilter} onChange={(e) => setCollegeFilter(e.target.value)}>
                <option value="">All Greater Noida Campuses</option>
                {GREATER_NOIDA_COLLEGES.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Sector / Area</label>
              <select className="form-select" value={areaFilter} onChange={(e) => setAreaFilter(e.target.value)}>
                <option value="">All Sectors</option>
                <option value="Knowledge Park III">Knowledge Park III</option>
                <option value="Knowledge Park II">Knowledge Park II</option>
                <option value="Tech Zone 4">Tech Zone 4</option>
                <option value="Pari Chowk">Pari Chowk / Delta 1</option>
                <option value="Sector 150">Sector 150</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Max Rent: <b>₹{maxRent.toLocaleString('en-IN')}</b>/mo</label>
              <input 
                type="range" 
                min="5000" 
                max="30000" 
                step="1000" 
                value={maxRent} 
                onChange={(e) => setMaxRent(Number(e.target.value))}
                style={{ accentColor: '#FF5A3C', marginTop: '8px' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">BHK Type</label>
              <select className="form-select" value={bhkFilter} onChange={(e) => setBhkFilter(e.target.value)}>
                <option value="All">All Configuration</option>
                <option value="1 BHK">1 BHK</option>
                <option value="2 BHK">2 BHK</option>
                <option value="3 BHK">3 BHK</option>
                <option value="Single & Twin Sharing">PG Sharing</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Furnishing Status</label>
              <select className="form-select" value={furnishedFilter} onChange={(e) => setFurnishedFilter(e.target.value)}>
                <option value="All">Any Furnishing</option>
                <option value="Fully Furnished">Fully Furnished</option>
                <option value="Semi-Furnished">Semi-Furnished</option>
                <option value="Unfurnished">Unfurnished</option>
              </select>
            </div>
          </div>
        </div>

        {/* Listings Grid */}
        {filteredListings.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))', gap: '24px' }}>
            {filteredListings.map(listing => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
            <Building size={40} color="#FF735A" style={{ marginBottom: '12px' }} />
            <h3>No Properties Found</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '6px' }}>
              Try adjusting your rent budget or area selection.
            </p>
          </div>
        )}
      </div>

      {/* Floating Compare Drawer Bar */}
      {compareListings.length > 0 && (
        <div style={{
          position: 'fixed',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 90,
          width: '90%',
          maxWidth: '680px',
          background: 'rgba(18, 24, 36, 0.95)',
          backdropFilter: 'blur(16px)',
          border: '1px solid var(--accent-primary)',
          borderRadius: '16px',
          padding: '16px 24px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.7)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#FFF', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Layers size={16} color="#FF735A" /> Comparing <b>{compareListings.length} / 3</b> Properties
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              Compare rent, deposit, distance to Galgotias/Sharda side-by-side.
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <Link to="/saved" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>
              View Matrix <ArrowRight size={14} />
            </Link>
            <button onClick={clearCompare} style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}>
              <X size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
