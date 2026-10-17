import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { GREATER_NOIDA_COLLEGES } from '../data/mockData';
import ListingCard from '../components/ListingCard';
import AiCompatibilityCard from '../components/AiCompatibilityCard';
import { 
  Sparkles, 
  Search, 
  MapPin, 
  ShieldCheck, 
  Users, 
  Building, 
  CheckCircle, 
  ArrowRight, 
  HeartHandshake, 
  Lock, 
  Compass
} from 'lucide-react';

export default function HomePage() {
  const { listings, roommates } = useData();
  const navigate = useNavigate();

  const [selectedCollege, setSelectedCollege] = useState('');
  const [selectedGender, setSelectedGender] = useState('Any');
  const [budget, setBudget] = useState(12000);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate(`/flats?college=${selectedCollege}&gender=${selectedGender}&budget=${budget}`);
  };

  return (
    <div>
      {/* HERO SECTION */}
      <section style={{
        position: 'relative',
        padding: '70px 0 90px',
        overflow: 'hidden',
        background: 'radial-gradient(circle at 50% 20%, rgba(255, 90, 60, 0.15), transparent 70%)'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '840px', margin: '0 auto 40px' }}>
            <div className="badge badge-primary" style={{ marginBottom: '16px', fontSize: '13px', padding: '6px 14px' }}>
              <Sparkles size={14} /> #1 AI Roommate & PG Finder in Greater Noida
            </div>
            <h1 style={{ fontSize: 'clamp(32px, 5vw, 54px)', letterSpacing: '-0.03em', marginBottom: '20px', lineHeight: '1.15' }}>
              Find Your Ideal Stay Partner <br />
              <span className="gradient-text">Matched by Gemini AI</span>
            </h1>
            <p style={{ fontSize: '17px', color: 'var(--text-muted)', lineHeight: '1.6', maxWidth: '700px', margin: '0 auto' }}>
              Say goodbye to lifestyle conflicts and fake listings across WhatsApp groups. Get an exact <b>Compatibility Score</b> before connecting with roommates near Galgotias, Sharda, Bennett & Tech Parks.
            </p>
          </div>

          {/* Quick Search Box */}
          <div className="glass-panel" style={{ padding: '24px', maxWidth: '960px', margin: '0 auto', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
            <form onSubmit={handleSearchSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', alignItems: 'flex-end' }}>
              <div className="form-group">
                <label className="form-label"><MapPin size={12} color="#FF735A" /> Nearby College Campus</label>
                <select 
                  className="form-select"
                  value={selectedCollege}
                  onChange={(e) => setSelectedCollege(e.target.value)}
                >
                  <option value="">All Greater Noida Colleges</option>
                  {GREATER_NOIDA_COLLEGES.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.area})</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label"><Users size={12} color="#4ECDC4" /> Gender Preference</label>
                <select 
                  className="form-select"
                  value={selectedGender}
                  onChange={(e) => setSelectedGender(e.target.value)}
                >
                  <option value="Any">Any Gender</option>
                  <option value="Boys">Boys Only</option>
                  <option value="Girls">Girls Only</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Max Budget: <b>₹{budget.toLocaleString('en-IN')}</b>/mo</label>
                <input 
                  type="range" 
                  min="5000" 
                  max="30000" 
                  step="500" 
                  value={budget} 
                  onChange={(e) => setBudget(Number(e.target.value))}
                  style={{ accentColor: '#FF5A3C', cursor: 'pointer', height: '8px', marginTop: '10px' }}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ height: '44px', width: '100%' }}>
                <Search size={18} /> Find Roommates & Flats
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* COLLEGE HUBS */}
      <section style={{ padding: '40px 0 60px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px' }}>
            <div>
              <div className="badge badge-purple" style={{ marginBottom: '8px' }}>Campus Hubs</div>
              <h2 style={{ fontSize: '26px' }}>Greater Noida College Communities</h2>
            </div>
            <Link to="/map" style={{ color: '#FF735A', textDecoration: 'none', fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              Explore Map View <ArrowRight size={16} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            {GREATER_NOIDA_COLLEGES.map(c => (
              <div 
                key={c.id} 
                className="glass-card" 
                onClick={() => navigate(`/flats?college=${c.id}`)}
                style={{ padding: '20px', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s ease' }}
              >
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(255,90,60,0.15)', color: '#FF735A', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                  <Building size={22} />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>{c.name}</h3>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{c.area}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI MATCHING PREVIEW */}
      <section style={{ padding: '50px 0', background: 'rgba(18,24,36,0.4)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 40px' }}>
            <span className="badge badge-emerald" style={{ marginBottom: '8px' }}><Sparkles size={12} /> Gemini Compatibility Engine</span>
            <h2 style={{ fontSize: '30px', marginBottom: '12px' }}>Top AI-Recommended Roommates</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
              Calculated based on your lifestyle questionnaire (sleep hours, food habit, noise level, and clean standards).
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {roommates.slice(0, 3).map(user => (
              <AiCompatibilityCard key={user.id} targetUser={user} />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section style={{ padding: '70px 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
            <div>
              <span className="badge badge-amber" style={{ marginBottom: '8px' }}>Verified Stay</span>
              <h2 style={{ fontSize: '28px' }}>Featured Accommodation Listings</h2>
            </div>
            <Link to="/flats" className="btn btn-secondary" style={{ fontSize: '13px' }}>
              View All Listings <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {listings.slice(0, 3).map(listing => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: '60px 0 80px', background: '#070A0F', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 50px' }}>
            <h2 style={{ fontSize: '32px', marginBottom: '12px' }}>How FlatMate Works</h2>
            <p style={{ color: 'var(--text-muted)' }}>4 simple steps to find your stay partner in Greater Noida.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
            <div className="glass-card" style={{ padding: '24px', textAlign: 'center' }}>
              <div style={{ fontSize: '28px', fontWeight: 900, color: '#FF735A', marginBottom: '12px' }}>01</div>
              <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Take Lifestyle Quiz</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Answer 9 quick questions about sleep time, food preferences, noise, and budget.</p>
            </div>

            <div className="glass-card" style={{ padding: '24px', textAlign: 'center' }}>
              <div style={{ fontSize: '28px', fontWeight: 900, color: '#4ECDC4', marginBottom: '12px' }}>02</div>
              <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>AI Matching Engine</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Gemini AI calculates compatibility scores and predicts potential flatmate conflicts.</p>
            </div>

            <div className="glass-card" style={{ padding: '24px', textAlign: 'center' }}>
              <div style={{ fontSize: '28px', fontWeight: 900, color: '#A78BFA', marginBottom: '12px' }}>03</div>
              <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Chat & Connect</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Chat securely with verified students and owners before visiting properties.</p>
            </div>

            <div className="glass-card" style={{ padding: '24px', textAlign: 'center' }}>
              <div style={{ fontSize: '28px', fontWeight: 900, color: '#34D399', marginBottom: '12px' }}>04</div>
              <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>Move-in & Review</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Visit the room, sign a verified digital agreement, and share your review.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
