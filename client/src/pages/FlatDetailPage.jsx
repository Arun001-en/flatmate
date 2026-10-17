import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { 
  Building, 
  MapPin, 
  Sparkles, 
  ShieldCheck, 
  Star, 
  Heart, 
  PhoneCall, 
  MessageSquare, 
  CheckCircle, 
  AlertCircle, 
  ArrowLeft,
  Share2,
  Calendar,
  Layers,
  ChevronRight
} from 'lucide-react';
import { generateRelocationSafetyChecklist } from '../services/aiService';

export default function FlatDetailPage() {
  const { id } = useParams();
  const { listings, reviews, addReview, setActiveChatUserId } = useData();
  const { savedListings, toggleSaveListing } = useAuth();
  const navigate = useNavigate();

  const listing = listings.find(l => l.id === id) || listings[0];
  const [activeImg, setActiveImg] = useState(listing.images[0]);
  const [showPhoneModal, setShowPhoneModal] = useState(false);

  // Review Form state
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [revSuccess, setRevSuccess] = useState(false);

  const propertyReviews = reviews.filter(r => r.targetId === listing.id);
  const isSaved = savedListings.includes(listing.id);
  const safetyChecklist = generateRelocationSafetyChecklist(listing.genderPreference, listing.area);

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!revComment.trim()) return;
    addReview(listing.id, 'Student Reviewer', revRating, revComment);
    setRevComment('');
    setRevSuccess(true);
    setTimeout(() => setRevSuccess(false), 3000);
  };

  const handleStartChat = () => {
    setActiveChatUserId('user-201');
    navigate('/chat');
  };

  return (
    <div style={{ padding: '30px 0 80px' }}>
      <div className="container">
        {/* Back Link */}
        <Link to="/flats" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', textDecoration: 'none', fontSize: '14px', marginBottom: '20px' }}>
          <ArrowLeft size={16} /> Back to All Listings
        </Link>

        {/* Gallery */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px', marginBottom: '32px' }}>
          <div style={{ position: 'relative', height: '420px', borderRadius: '16px', overflow: 'hidden', background: '#070A0F' }}>
            <img src={activeImg} alt={listing.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', height: '420px', overflowY: 'auto' }}>
            {listing.images.map((img, idx) => (
              <div 
                key={idx}
                onClick={() => setActiveImg(img)}
                style={{ 
                  height: '130px', 
                  borderRadius: '12px', 
                  overflow: 'hidden', 
                  cursor: 'pointer',
                  border: activeImg === img ? '2px solid #FF5A3C' : '2px solid transparent',
                  opacity: activeImg === img ? 1 : 0.7
                }}
              >
                <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>

        {/* Main Content Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
          <div>
            {/* Title & Badges */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
              <span className="badge badge-primary">{listing.type}</span>
              <span className="badge badge-emerald">{listing.bhk}</span>
              <span className="badge badge-purple">{listing.furnished}</span>
            </div>

            <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>{listing.title}</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '24px' }}>
              <MapPin size={16} color="#FF735A" /> {listing.address}
            </p>

            {/* Price & Overview Cards */}
            <div className="glass-panel" style={{ padding: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '16px', marginBottom: '32px' }}>
              <div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Rent Per Bed</div>
                <div style={{ fontSize: '20px', fontWeight: 800, color: '#FF735A' }}>₹{listing.rent.toLocaleString('en-IN')}</div>
              </div>

              <div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Security Deposit</div>
                <div style={{ fontSize: '18px', fontWeight: 700, color: '#FFF' }}>₹{listing.deposit.toLocaleString('en-IN')}</div>
              </div>

              <div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Available Beds</div>
                <div style={{ fontSize: '18px', fontWeight: 700, color: '#34D399' }}>{listing.availableBeds} Bed(s)</div>
              </div>

              <div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Gender Allowed</div>
                <div style={{ fontSize: '18px', fontWeight: 700, color: '#A78BFA' }}>{listing.genderPreference}</div>
              </div>
            </div>

            {/* AI Summary */}
            <div className="glass-panel" style={{ padding: '24px', marginBottom: '32px', border: '1px solid rgba(78,205,196,0.3)', background: 'rgba(78,205,196,0.05)' }}>
              <h3 style={{ fontSize: '16px', color: '#4ECDC4', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Sparkles size={18} /> Gemini AI Accommodation Summary
              </h3>
              <p style={{ color: '#D1D5DB', fontSize: '14px', lineHeight: '1.6' }}>
                {listing.aiSummary}
              </p>
            </div>

            {/* Amenities */}
            <div className="glass-panel" style={{ padding: '24px', marginBottom: '32px' }}>
              <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Amenities & Facilities</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
                {listing.amenities.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px', color: '#E5E7EB' }}>
                    <CheckCircle size={16} color="#34D399" /> {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Nearby Proximity Matrix */}
            <div className="glass-panel" style={{ padding: '24px', marginBottom: '32px' }}>
              <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Nearby Colleges & Metro Connectivity</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <h4 style={{ fontSize: '14px', color: '#FF735A', marginBottom: '10px' }}>Colleges & Universities</h4>
                  {listing.nearbyColleges.map((c, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-subtle)', fontSize: '13px' }}>
                      <span>🎓 {c.name}</span>
                      <b style={{ color: '#34D399' }}>{c.distance}</b>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 style={{ fontSize: '14px', color: '#4ECDC4', marginBottom: '10px' }}>Metro Stations</h4>
                  <div style={{ padding: '8px 0', fontSize: '13px' }}>
                    🚇 Aqua Line: <b>{listing.nearbyMetro}</b>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Safety Checklist */}
            <div className="glass-panel" style={{ padding: '24px', marginBottom: '32px' }}>
              <h3 style={{ fontSize: '18px', marginBottom: '16px', color: '#FBBF24', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={20} /> AI Greater Noida Relocation Checklist
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {safetyChecklist.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', background: 'rgba(10,13,20,0.5)', padding: '12px', borderRadius: '10px' }}>
                    <CheckCircle size={16} color={item.mandatory ? '#FF5A3C' : '#34D399'} style={{ marginTop: '2px' }} />
                    <div>
                      <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#FFF' }}>{item.title}</div>
                      <div style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews Section */}
            <div className="glass-panel" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Student & Tenant Reviews</h3>
              {propertyReviews.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
                  {propertyReviews.map(r => (
                    <div key={r.id} style={{ background: 'rgba(10,13,20,0.5)', padding: '14px', borderRadius: '10px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <b style={{ fontSize: '14px', color: '#FFF' }}>{r.authorName}</b>
                        <div style={{ color: '#FBBF24', fontSize: '12px', fontWeight: 700 }}>
                          ★ {r.rating}/5 ({r.date})
                        </div>
                      </div>
                      <p style={{ fontSize: '13px', color: '#D1D5DB' }}>"{r.comment}"</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginBottom: '20px' }}>No reviews yet. Be the first to leave feedback!</p>
              )}

              {/* Add Review Form */}
              <form onSubmit={handleAddReview} style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
                <h4 style={{ fontSize: '14px', marginBottom: '10px' }}>Write a Review</h4>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Rating:</span>
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRevRating(star)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: star <= revRating ? '#FBBF24' : '#4B5563', fontSize: '18px' }}
                    >
                      ★
                    </button>
                  ))}
                </div>
                <textarea 
                  className="form-textarea" 
                  rows={2} 
                  value={revComment} 
                  onChange={(e) => setRevComment(e.target.value)} 
                  placeholder="Share your experience about clean maintenance, WiFi, owner behavior..."
                  required
                  style={{ marginBottom: '10px', width: '100%' }}
                />
                <button type="submit" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>
                  Submit Review
                </button>
              </form>
            </div>
          </div>

          {/* Right Sidebar */}
          <div>
            <div className="glass-panel" style={{ padding: '24px', position: 'sticky', top: '90px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <img src={listing.ownerAvatar} alt={listing.ownerName} style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }} />
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: 700 }}>{listing.ownerName}</h4>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{listing.ownerRole}</p>
                </div>
              </div>

              {listing.verified && (
                <div className="badge badge-emerald" style={{ width: '100%', justifyContent: 'center', marginBottom: '20px', padding: '6px' }}>
                  <ShieldCheck size={14} /> Verified Property Owner
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                <button onClick={handleStartChat} className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
                  <MessageSquare size={16} /> Direct Message Owner
                </button>

                <button onClick={() => setShowPhoneModal(true)} className="btn btn-secondary" style={{ width: '100%', padding: '12px' }}>
                  <PhoneCall size={16} /> Show Phone Number
                </button>

                <button onClick={() => toggleSaveListing(listing.id)} className="btn btn-secondary" style={{ width: '100%', padding: '12px', color: isSaved ? '#FF5A3C' : '#FFF' }}>
                  <Heart size={16} fill={isSaved ? '#FF5A3C' : 'none'} /> {isSaved ? 'Saved to Favorites' : 'Bookmark Property'}
                </button>
              </div>

              {showPhoneModal && (
                <div style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid #10B981', padding: '12px', borderRadius: '10px', textAlign: 'center', fontSize: '14px', fontWeight: 700, color: '#34D399' }}>
                  📞 Call: {listing.ownerPhone}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
