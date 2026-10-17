import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Building, 
  MapPin, 
  Sparkles, 
  Heart, 
  ShieldCheck, 
  Star, 
  Bed, 
  Layers, 
  Check, 
  ChevronRight,
  PhoneCall
} from 'lucide-react';

export default function ListingCard({ listing }) {
  const { savedListings, toggleSaveListing } = useAuth();
  const { compareListings, toggleCompare } = useData();
  const [showAiSummary, setShowAiSummary] = useState(false);
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  const isSaved = savedListings.includes(listing.id);
  const isCompared = compareListings.includes(listing.id);

  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '100%' }}>
      {/* Image Banner */}
      <div style={{ position: 'relative', width: '100%', height: '210px', background: '#070A0F', overflow: 'hidden' }}>
        <img 
          src={listing.images[activeImgIdx] || listing.images[0]} 
          alt={listing.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
        />

        {/* Top Badges Overlay */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', right: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            <span className="badge badge-primary" style={{ backdropFilter: 'blur(8px)', background: 'rgba(10,13,20,0.75)' }}>
              {listing.type}
            </span>
            <span className="badge badge-emerald" style={{ backdropFilter: 'blur(8px)', background: 'rgba(10,13,20,0.75)' }}>
              {listing.bhk}
            </span>
          </div>

          <button 
            onClick={(e) => { e.preventDefault(); toggleSaveListing(listing.id); }}
            style={{ 
              background: 'rgba(10,13,20,0.75)', 
              backdropFilter: 'blur(8px)', 
              border: 'none', 
              borderRadius: '50%', 
              width: '34px', 
              height: '34px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              cursor: 'pointer',
              color: isSaved ? '#FF5A3C' : '#FFF'
            }}
          >
            <Heart size={18} fill={isSaved ? '#FF5A3C' : 'none'} />
          </button>
        </div>

        {/* Image Dots Indicator */}
        {listing.images.length > 1 && (
          <div style={{ position: 'absolute', bottom: '10px', left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: '6px' }}>
            {listing.images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImgIdx(idx)}
                style={{
                  width: activeImgIdx === idx ? '16px' : '6px',
                  height: '6px',
                  borderRadius: '3px',
                  background: activeImgIdx === idx ? '#FF5A3C' : 'rgba(255,255,255,0.5)',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'all 0.2s'
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
          <div>
            <div style={{ fontSize: '20px', fontWeight: 800, color: '#FFF', fontFamily: 'var(--font-display)' }}>
              ₹{listing.rent.toLocaleString('en-IN')} <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-muted)' }}>/ bed / month</span>
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>
              Deposit: ₹{listing.deposit.toLocaleString('en-IN')}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'rgba(245,158,11,0.15)', padding: '4px 8px', borderRadius: '6px', fontSize: '12px', color: '#FBBF24', fontWeight: 700 }}>
            <Star size={14} fill="#FBBF24" /> {listing.rating} ({listing.reviewsCount})
          </div>
        </div>

        <Link to={`/flat/${listing.id}`} style={{ textDecoration: 'none' }}>
          <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#FFF', marginBottom: '8px', lineHeight: '1.4' }}>
            {listing.title}
          </h3>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
          <MapPin size={14} color="#FF735A" /> {listing.address}
        </div>

        {/* College Distance Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
          {listing.nearbyColleges.map((c, i) => (
            <span key={i} style={{ fontSize: '11px', background: 'rgba(255,255,255,0.06)', padding: '3px 8px', borderRadius: '6px', color: '#E5E7EB' }}>
              🎓 {c.name}: <b>{c.distance}</b>
            </span>
          ))}
        </div>

        {/* AI Summary Banner */}
        <div style={{ background: 'rgba(78,205,196,0.08)', border: '1px solid rgba(78,205,196,0.2)', borderRadius: '10px', padding: '10px 12px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#4ECDC4', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Sparkles size={13} /> Gemini AI Listing Summary
            </span>
            <button 
              onClick={() => setShowAiSummary(v => !v)}
              style={{ background: 'none', border: 'none', color: '#4ECDC4', fontSize: '11px', cursor: 'pointer', fontWeight: 600 }}
            >
              {showAiSummary ? 'Hide' : 'Expand'}
            </button>
          </div>
          <p style={{ fontSize: '12px', color: '#9CA3AF', lineHeight: '1.4' }}>
            {showAiSummary ? listing.aiSummary : `${listing.aiSummary.slice(0, 75)}...`}
          </p>
        </div>

        {/* Bottom Actions */}
        <div style={{ marginTop: 'auto', display: 'flex', gap: '10px', alignItems: 'center', paddingTop: '14px', borderTop: '1px solid var(--border-subtle)' }}>
          <Link to={`/flat/${listing.id}`} className="btn btn-secondary" style={{ flex: 1, padding: '8px 12px', fontSize: '12.5px' }}>
            View Details <ChevronRight size={14} />
          </Link>

          <button 
            onClick={() => toggleCompare(listing.id)}
            className="btn btn-outline-primary"
            style={{ 
              padding: '8px 12px', 
              fontSize: '12px',
              background: isCompared ? 'rgba(255,90,60,0.2)' : 'transparent'
            }}
          >
            {isCompared ? <Check size={14} /> : <Layers size={14} />} Compare
          </button>
        </div>
      </div>
    </div>
  );
}
