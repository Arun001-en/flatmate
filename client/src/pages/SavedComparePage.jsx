import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import ListingCard from '../components/ListingCard';
import AiCompatibilityCard from '../components/AiCompatibilityCard';
import { Heart, Layers, Trash2, ArrowRight, Building, Users, CheckCircle, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SavedComparePage() {
  const { savedListings, savedRoommates } = useAuth();
  const { listings, roommates, compareListings, clearCompare } = useData();

  const savedListingsData = listings.filter(l => savedListings.includes(l.id));
  const savedRoommatesData = roommates.filter(r => savedRoommates.includes(r.id));
  const comparedListingsData = listings.filter(l => compareListings.includes(l.id));

  return (
    <div style={{ padding: '40px 0 80px' }}>
      <div className="container">
        {/* Title */}
        <div style={{ marginBottom: '32px' }}>
          <span className="badge badge-primary" style={{ marginBottom: '8px' }}>
            <Heart size={14} /> Saved Items & Comparison Matrix
          </span>
          <h1 style={{ fontSize: '32px' }}>Bookmarks & Comparison</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
            Review bookmarked stay options, roommates, and compare up to 3 properties side-by-side.
          </p>
        </div>

        {/* SECTION 1: SIDE-BY-SIDE COMPARISON MATRIX */}
        {comparedListingsData.length > 0 ? (
          <div className="glass-panel" style={{ padding: '24px', marginBottom: '48px', border: '1px solid var(--accent-primary)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '20px', color: '#FF735A', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Layers size={20} /> Property Comparison Matrix ({comparedListingsData.length} Selected)
              </h2>
              <button onClick={clearCompare} className="btn btn-secondary" style={{ fontSize: '12px', padding: '6px 12px' }}>
                Clear Comparison
              </button>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', color: '#FFF', fontSize: '13.5px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-subtle)', background: 'rgba(10,13,20,0.6)' }}>
                    <th style={{ padding: '12px', textAlign: 'left', width: '160px', color: 'var(--text-muted)' }}>Feature</th>
                    {comparedListingsData.map(p => (
                      <th key={p.id} style={{ padding: '12px', textAlign: 'left', minWidth: '220px' }}>
                        <div style={{ fontWeight: 800, fontSize: '15px', color: '#FFF' }}>{p.title}</div>
                        <div style={{ fontSize: '12px', color: '#FF735A' }}>{p.area}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '12px', color: 'var(--text-muted)', fontWeight: 700 }}>Monthly Rent</td>
                    {comparedListingsData.map(p => (
                      <td key={p.id} style={{ padding: '12px', fontWeight: 800, color: '#FF735A' }}>
                        ₹{p.rent.toLocaleString('en-IN')}/mo
                      </td>
                    ))}
                  </tr>

                  <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '12px', color: 'var(--text-muted)', fontWeight: 700 }}>Security Deposit</td>
                    {comparedListingsData.map(p => (
                      <td key={p.id} style={{ padding: '12px' }}>₹{p.deposit.toLocaleString('en-IN')}</td>
                    ))}
                  </tr>

                  <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '12px', color: 'var(--text-muted)', fontWeight: 700 }}>Configuration</td>
                    {comparedListingsData.map(p => (
                      <td key={p.id} style={{ padding: '12px' }}><span className="badge badge-emerald">{p.bhk}</span></td>
                    ))}
                  </tr>

                  <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '12px', color: 'var(--text-muted)', fontWeight: 700 }}>Campus Proximity</td>
                    {comparedListingsData.map(p => (
                      <td key={p.id} style={{ padding: '12px', fontSize: '12px' }}>
                        {p.nearbyColleges.map(c => `${c.name} (${c.distance})`).join(', ')}
                      </td>
                    ))}
                  </tr>

                  <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '12px', color: 'var(--text-muted)', fontWeight: 700 }}>Furnished Status</td>
                    {comparedListingsData.map(p => (
                      <td key={p.id} style={{ padding: '12px' }}>{p.furnished}</td>
                    ))}
                  </tr>

                  <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '12px', color: 'var(--text-muted)', fontWeight: 700 }}>Action</td>
                    {comparedListingsData.map(p => (
                      <td key={p.id} style={{ padding: '12px' }}>
                        <Link to={`/flat/${p.id}`} className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '12px' }}>
                          View Listing
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="glass-panel" style={{ padding: '20px', marginBottom: '40px', textAlign: 'center', background: 'rgba(10,13,20,0.5)' }}>
            <Layers size={24} color="var(--text-dim)" style={{ marginBottom: '6px' }} />
            <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
              No properties selected for comparison. Click <b>"Compare"</b> on any flat card to add items.
            </p>
          </div>
        )}

        {/* SECTION 2: BOOKMARKED LISTINGS */}
        <div style={{ marginBottom: '48px' }}>
          <h2 style={{ fontSize: '22px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Building size={20} color="#FF735A" /> Saved Accommodation Listings ({savedListingsData.length})
          </h2>

          {savedListingsData.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
              {savedListingsData.map(item => (
                <ListingCard key={item.id} listing={item} />
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>No saved properties yet. Click the heart icon on any listing to bookmark it.</p>
          )}
        </div>

        {/* SECTION 3: SAVED ROOMMATES */}
        <div>
          <h2 style={{ fontSize: '22px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Users size={20} color="#4ECDC4" /> Saved Potential Roommates ({savedRoommatesData.length})
          </h2>

          {savedRoommatesData.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
              {savedRoommatesData.map(target => (
                <AiCompatibilityCard key={target.id} targetUser={target} />
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>No saved roommates yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
