import { useState } from 'react';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import AiCompatibilityCard from '../components/AiCompatibilityCard';
import { Sparkles, SlidersHorizontal, Users, Filter, Search, RotateCcw } from 'lucide-react';
import { GREATER_NOIDA_COLLEGES } from '../data/mockData';

export default function RoommateMatchesPage() {
  const { roommates } = useData();
  const { user } = useAuth();

  const [genderFilter, setGenderFilter] = useState('All');
  const [collegeFilter, setCollegeFilter] = useState('');
  const [maxBudget, setMaxBudget] = useState(20000);
  const [foodFilter, setFoodFilter] = useState('All');
  const [sleepFilter, setSleepFilter] = useState('All');

  const filteredRoommates = roommates.filter(item => {
    if (genderFilter !== 'All' && item.gender !== genderFilter) return false;
    if (collegeFilter && !item.organization.toLowerCase().includes(collegeFilter.toLowerCase())) return false;
    if (item.budget > maxBudget) return false;
    if (foodFilter !== 'All' && item.lifestyle?.foodPreference !== foodFilter) return false;
    if (sleepFilter !== 'All' && item.lifestyle?.sleepSchedule !== sleepFilter) return false;
    return true;
  });

  const resetFilters = () => {
    setGenderFilter('All');
    setCollegeFilter('');
    setMaxBudget(20000);
    setFoodFilter('All');
    setSleepFilter('All');
  };

  return (
    <div style={{ padding: '40px 0 80px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
          <div>
            <div className="badge badge-primary" style={{ marginBottom: '8px' }}>
              <Sparkles size={14} /> Gemini AI Matching Engine
            </div>
            <h1 style={{ fontSize: '32px' }}>Recommended Roommates</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
              Showing highest compatibility matches for <b>{user.name}</b> in Greater Noida.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="glass-panel" style={{ padding: '20px', marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: '#FF735A', fontWeight: 700, fontSize: '14px' }}>
            <Filter size={16} /> Filter Roommates
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">Gender</label>
              <select className="form-select" value={genderFilter} onChange={(e) => setGenderFilter(e.target.value)}>
                <option value="All">All Genders</option>
                <option value="Male">Male Only</option>
                <option value="Female">Female Only</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">College / Company</label>
              <select className="form-select" value={collegeFilter} onChange={(e) => setCollegeFilter(e.target.value)}>
                <option value="">All Institutions</option>
                {GREATER_NOIDA_COLLEGES.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Max Budget: <b>₹{maxBudget.toLocaleString('en-IN')}</b></label>
              <input 
                type="range" 
                min="6000" 
                max="25000" 
                step="1000" 
                value={maxBudget} 
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                style={{ accentColor: '#FF5A3C', marginTop: '8px' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Dietary Habit</label>
              <select className="form-select" value={foodFilter} onChange={(e) => setFoodFilter(e.target.value)}>
                <option value="All">Any Food Preference</option>
                <option value="Veg">Vegetarian</option>
                <option value="Non-Veg">Non-Vegetarian</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Sleep Rhythm</label>
              <select className="form-select" value={sleepFilter} onChange={(e) => setSleepFilter(e.target.value)}>
                <option value="All">Any Sleep Schedule</option>
                <option value="Early Sleeper">Early Sleeper</option>
                <option value="Night Owl">Night Owl</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
            <button onClick={resetFilters} className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: '12px' }}>
              <RotateCcw size={14} /> Reset Filters
            </button>
          </div>
        </div>

        {/* Results Grid */}
        {filteredRoommates.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
            {filteredRoommates.map(target => (
              <AiCompatibilityCard key={target.id} targetUser={target} />
            ))}
          </div>
        ) : (
          <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
            <Users size={40} color="#FF735A" style={{ marginBottom: '12px' }} />
            <h3>No Roommates Found</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '6px' }}>
              Try loosening your budget slider or college selection to explore more stay partners in Greater Noida.
            </p>
            <button onClick={resetFilters} className="btn btn-primary" style={{ marginTop: '16px' }}>
              Reset Search Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
