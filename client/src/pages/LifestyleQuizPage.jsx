import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Sparkles, CheckCircle, ArrowRight, ShieldCheck, UserCheck, Moon, Sun, Flame, Wine, Dog, Sparkle, Volume2, Users, Briefcase } from 'lucide-react';
import { GREATER_NOIDA_COLLEGES } from '../data/mockData';

export default function LifestyleQuizPage() {
  const { user, updateProfile, updateLifestyle } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user.name || '',
    age: user.age || 21,
    gender: user.gender || 'Male',
    occupation: user.occupation || 'Student',
    organization: user.organization || 'Galgotias University',
    budget: user.budget || 9500,
    preferredArea: user.preferredArea || 'Knowledge Park III',
    moveInDate: user.moveInDate || '2026-08-01',
    bio: user.bio || '',
    sleepSchedule: user.lifestyle?.sleepSchedule || 'Night Owl',
    smoking: user.lifestyle?.smoking || 'No',
    drinking: user.lifestyle?.drinking || 'Never',
    pets: user.lifestyle?.pets || 'No',
    cleanliness: user.lifestyle?.cleanliness || 4,
    foodPreference: user.lifestyle?.foodPreference || 'Veg',
    noisePreference: user.lifestyle?.noisePreference || 'Moderate',
    guests: user.lifestyle?.guests || 'Occasionally',
    workingStyle: user.lifestyle?.workingStyle || 'Hybrid'
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({
      name: formData.name,
      age: formData.age,
      gender: formData.gender,
      occupation: formData.occupation,
      organization: formData.organization,
      budget: formData.budget,
      preferredArea: formData.preferredArea,
      moveInDate: formData.moveInDate,
      bio: formData.bio
    });

    updateLifestyle({
      sleepSchedule: formData.sleepSchedule,
      smoking: formData.smoking,
      drinking: formData.drinking,
      pets: formData.pets,
      cleanliness: formData.cleanliness,
      foodPreference: formData.foodPreference,
      noisePreference: formData.noisePreference,
      guests: formData.guests,
      workingStyle: formData.workingStyle
    });

    setSavedSuccess(true);
    setTimeout(() => {
      navigate('/matches');
    }, 1200);
  };

  return (
    <div style={{ padding: '40px 0 80px' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span className="badge badge-primary" style={{ marginBottom: '8px' }}>
            <Sparkles size={14} /> AI Questionnaire Input
          </span>
          <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Your Lifestyle & Preference Matrix</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
            This data powers Gemini AI to find your highest compatibility roommates in Greater Noida.
          </p>
        </div>

        {savedSuccess && (
          <div className="glass-panel" style={{ padding: '16px', background: 'rgba(16,185,129,0.2)', border: '1px solid #10B981', color: '#FFF', textAlign: 'center', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <CheckCircle size={20} color="#34D399" /> Profile & Lifestyle matrix saved! Redirecting to AI Matches...
          </div>
        )}

        <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '32px' }}>
          {/* SECTION 1: BASIC PROFILE */}
          <h3 style={{ fontSize: '18px', color: '#FF735A', marginBottom: '20px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '10px' }}>
            1. Basic Profile & Budget
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input 
                type="text" 
                className="form-input" 
                value={formData.name} 
                onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Gender</label>
              <select 
                className="form-select" 
                value={formData.gender} 
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
            <div className="form-group">
              <label className="form-label">College / Organization</label>
              <input 
                type="text" 
                className="form-input" 
                value={formData.organization} 
                onChange={(e) => setFormData({ ...formData, organization: e.target.value })} 
                placeholder="e.g. Galgotias University / HCL"
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Preferred Sector in Greater Noida</label>
              <select 
                className="form-select" 
                value={formData.preferredArea} 
                onChange={(e) => setFormData({ ...formData, preferredArea: e.target.value })}
              >
                <option value="Knowledge Park III">Knowledge Park III (Galgotias / Sharda)</option>
                <option value="Knowledge Park II">Knowledge Park II (GNIOT / GL Bajaj)</option>
                <option value="Tech Zone 4">Tech Zone 4 (Bennett / Gaur City)</option>
                <option value="Pari Chowk / Delta 1">Pari Chowk & Delta 1</option>
                <option value="Sector 150">Sector 150 Express Hub</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
            <div className="form-group">
              <label className="form-label">Monthly Rent Budget: <b>₹{formData.budget.toLocaleString('en-IN')}</b></label>
              <input 
                type="range" 
                min="5000" 
                max="30000" 
                step="500" 
                value={formData.budget} 
                onChange={(e) => setFormData({ ...formData, budget: Number(e.target.value) })}
                style={{ accentColor: '#FF5A3C', marginTop: '10px' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Expected Move-in Date</label>
              <input 
                type="date" 
                className="form-input" 
                value={formData.moveInDate} 
                onChange={(e) => setFormData({ ...formData, moveInDate: e.target.value })} 
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: '32px' }}>
            <label className="form-label">Short Bio / Roommate Expectation</label>
            <textarea 
              className="form-textarea" 
              rows={3} 
              value={formData.bio} 
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="Tell potential roommates about your study routine, hobbies, and house rules..."
            />
          </div>

          {/* SECTION 2: 9 LIFESTYLE METRICS */}
          <h3 style={{ fontSize: '18px', color: '#4ECDC4', marginBottom: '20px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '10px' }}>
            2. The 9 Lifestyle Metrics (AI Match Inputs)
          </h3>

          {/* 1. Sleep */}
          <div style={{ marginBottom: '20px' }}>
            <label className="form-label">1. Sleep Schedule</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '6px' }}>
              {['Early Sleeper', 'Night Owl'].map(opt => (
                <button
                  type="button"
                  key={opt}
                  onClick={() => setFormData({ ...formData, sleepSchedule: opt })}
                  className={`btn ${formData.sleepSchedule === opt ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ justifyContent: 'flex-start' }}
                >
                  {opt === 'Early Sleeper' ? <Sun size={16} /> : <Moon size={16} />} {opt}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Smoking & 3. Drinking */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div>
              <label className="form-label">2. Smoking</label>
              <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
                {['No', 'Yes'].map(opt => (
                  <button
                    type="button"
                    key={opt}
                    onClick={() => setFormData({ ...formData, smoking: opt })}
                    className={`btn ${formData.smoking === opt ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ flex: 1 }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="form-label">3. Drinking</label>
              <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                {['Never', 'Occasionally', 'Yes'].map(opt => (
                  <button
                    type="button"
                    key={opt}
                    onClick={() => setFormData({ ...formData, drinking: opt })}
                    className={`btn ${formData.drinking === opt ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ flex: 1, padding: '8px 6px', fontSize: '12px' }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Food & 5. Pets */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div>
              <label className="form-label">4. Food Preference</label>
              <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                {['Veg', 'Non-Veg', 'Vegan'].map(opt => (
                  <button
                    type="button"
                    key={opt}
                    onClick={() => setFormData({ ...formData, foodPreference: opt })}
                    className={`btn ${formData.foodPreference === opt ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ flex: 1, padding: '8px 6px', fontSize: '12px' }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="form-label">5. Pets Friendly</label>
              <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
                {['No', 'Yes'].map(opt => (
                  <button
                    type="button"
                    key={opt}
                    onClick={() => setFormData({ ...formData, pets: opt })}
                    className={`btn ${formData.pets === opt ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ flex: 1 }}
                  >
                    <Dog size={16} /> {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 6. Cleanliness 1-5 */}
          <div style={{ marginBottom: '20px' }}>
            <label className="form-label">6. Cleanliness Scale: <b>{formData.cleanliness} / 5</b></label>
            <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
              {[1, 2, 3, 4, 5].map(rating => (
                <button
                  type="button"
                  key={rating}
                  onClick={() => setFormData({ ...formData, cleanliness: rating })}
                  style={{
                    flex: 1,
                    padding: '10px',
                    borderRadius: '8px',
                    border: formData.cleanliness === rating ? '2px solid #FF5A3C' : '1px solid var(--border-subtle)',
                    background: formData.cleanliness === rating ? 'rgba(255,90,60,0.2)' : 'rgba(10,13,20,0.6)',
                    color: '#FFF',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Level {rating}
                </button>
              ))}
            </div>
          </div>

          {/* 7. Noise Preference */}
          <div style={{ marginBottom: '20px' }}>
            <label className="form-label">7. Preferred Noise Environment</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginTop: '6px' }}>
              {['Silent', 'Moderate', 'Party Friendly'].map(opt => (
                <button
                  type="button"
                  key={opt}
                  onClick={() => setFormData({ ...formData, noisePreference: opt })}
                  className={`btn ${formData.noisePreference === opt ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '8px 6px', fontSize: '12px' }}
                >
                  <Volume2 size={14} /> {opt}
                </button>
              ))}
            </div>
          </div>

          {/* 8. Guests & 9. Work Style */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '32px' }}>
            <div>
              <label className="form-label">8. Guest Frequency</label>
              <select 
                className="form-select"
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                style={{ marginTop: '6px' }}
              >
                <option value="Never">Never / Rare</option>
                <option value="Occasionally">Occasionally (Weekends)</option>
                <option value="Frequently">Frequently</option>
              </select>
            </div>

            <div>
              <label className="form-label">9. Working Style</label>
              <select 
                className="form-select"
                value={formData.workingStyle}
                onChange={(e) => setFormData({ ...formData, workingStyle: e.target.value })}
                style={{ marginTop: '6px' }}
              >
                <option value="Office">Daily College / Office</option>
                <option value="Remote">Remote / Work from Home</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px', fontSize: '16px' }}>
            <Sparkles size={18} /> Save & Calculate AI Compatibility Scores
          </button>
        </form>
      </div>
    </div>
  );
}
