import { useState } from 'react';
import { useData } from '../context/DataContext';
import { GREATER_NOIDA_COLLEGES, METRO_STATIONS } from '../data/mockData';
import { MapPin, Navigation, Building, Filter, Sparkles, PhoneCall, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MapViewPage() {
  const { listings } = useData();
  const [selectedCollege, setSelectedCollege] = useState(GREATER_NOIDA_COLLEGES[0]);
  const [radiusKm, setRadiusKm] = useState(5);
  const [activeProperty, setActiveProperty] = useState(listings[0]);

  // Haversine formula to compute distance in KM
  const getDistanceKm = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth radius in KM
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return (R * c).toFixed(1);
  };

  const filteredProperties = listings.filter(item => {
    if (!item.coordinates) return true;
    const dist = getDistanceKm(
      selectedCollege.lat, selectedCollege.lng,
      item.coordinates.lat, item.coordinates.lng
    );
    return Number(dist) <= radiusKm;
  });

  return (
    <div style={{ padding: '30px 0 80px' }}>
      <div className="container">
        {/* Title */}
        <div style={{ marginBottom: '24px' }}>
          <span className="badge badge-primary" style={{ marginBottom: '8px' }}>
            <Navigation size={14} /> Interactive Greater Noida Geolocation Engine
          </span>
          <h1 style={{ fontSize: '30px' }}>Map & Nearby Radius Search</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
            Visualize stay options, Aqua Line Metro stations, and commute distances around your campus.
          </p>
        </div>

        {/* Radius & College Controls */}
        <div className="glass-panel" style={{ padding: '16px 24px', marginBottom: '24px', display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase' }}>
              Center Around Campus:
            </span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {GREATER_NOIDA_COLLEGES.map(col => (
                <button
                  key={col.id}
                  onClick={() => setSelectedCollege(col)}
                  className={`btn ${selectedCollege.id === col.id ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '6px 12px', fontSize: '12.5px' }}
                >
                  🎓 {col.name}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: 700 }}>Radius:</span>
            {[2, 5, 10].map(km => (
              <button
                key={km}
                onClick={() => setRadiusKm(km)}
                className={`btn ${radiusKm === km ? 'btn-outline-primary' : 'btn-secondary'}`}
                style={{ padding: '6px 12px', fontSize: '12px' }}
              >
                {km} KM Radius
              </button>
            ))}
          </div>
        </div>

        {/* Map Container & Sidebar */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', minHeight: '520px' }}>
          {/* Custom Stylized Map Box */}
          <div className="glass-panel" style={{ position: 'relative', overflow: 'hidden', padding: 0, minHeight: '520px', background: '#0D111A' }}>
            {/* Visual Geolocation Canvas */}
            <div style={{ width: '100%', height: '100%', position: 'relative', background: 'radial-gradient(circle at 50% 50%, #151D2A 0%, #0A0D14 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              
              {/* Radius rings */}
              <div style={{
                position: 'absolute',
                width: '320px',
                height: '320px',
                borderRadius: '50%',
                border: '1px stroke rgba(255,90,60,0.3)',
                background: 'rgba(255,90,60,0.04)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none'
              }}>
                <span style={{ position: 'absolute', top: '10px', fontSize: '11px', color: '#FF735A', fontWeight: 700 }}>
                  {radiusKm} KM Radius Circle around {selectedCollege.name}
                </span>
              </div>

              {/* Center College Landmark Pin */}
              <div style={{
                position: 'relative',
                zIndex: 10,
                textAlign: 'center'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #FF5A3C, #E03E22)',
                  color: '#FFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 25px rgba(255,90,60,0.8)',
                  margin: '0 auto 6px'
                }}>
                  <Building size={24} />
                </div>
                <div className="badge badge-primary" style={{ fontSize: '11px', background: '#0A0D14' }}>
                  🎓 {selectedCollege.name}
                </div>
              </div>

              {/* Metro Station Pins */}
              {METRO_STATIONS.map((m, idx) => (
                <div 
                  key={idx}
                  style={{
                    position: 'absolute',
                    top: `${30 + (idx * 15)}%`,
                    left: `${20 + (idx * 22)}%`,
                    zIndex: 5
                  }}
                >
                  <div style={{ background: '#4ECDC4', color: '#0A0D14', padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '4px', boxShadow: '0 4px 12px rgba(78,205,196,0.4)' }}>
                    🚇 {m.name}
                  </div>
                </div>
              ))}

              {/* Property Pins */}
              {filteredProperties.map((prop, idx) => {
                const isSelected = activeProperty?.id === prop.id;
                const dist = getDistanceKm(selectedCollege.lat, selectedCollege.lng, prop.coordinates?.lat || 28.4578, prop.coordinates?.lng || 77.5005);
                
                // Offset pins dynamically
                const topPos = 40 + (idx * 14) - (idx % 2 * 20);
                const leftPos = 35 + (idx * 18) - (idx % 3 * 15);

                return (
                  <div 
                    key={prop.id}
                    onClick={() => setActiveProperty(prop)}
                    style={{
                      position: 'absolute',
                      top: `${Math.min(80, Math.max(15, topPos))}%`,
                      left: `${Math.min(80, Math.max(15, leftPos))}%`,
                      cursor: 'pointer',
                      zIndex: isSelected ? 20 : 8,
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{
                      background: isSelected ? '#FF5A3C' : '#121824',
                      color: '#FFF',
                      border: isSelected ? '2px solid #FFF' : '1px solid var(--border-subtle)',
                      padding: '6px 12px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: 800,
                      boxShadow: '0 6px 16px rgba(0,0,0,0.6)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      transform: isSelected ? 'scale(1.15)' : 'scale(1)'
                    }}>
                      <MapPin size={14} color={isSelected ? '#FFF' : '#FF735A'} />
                      ₹{prop.rent.toLocaleString('en-IN')} • {dist} km
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Property Popup Info */}
          <div>
            {activeProperty ? (
              <div className="glass-panel" style={{ padding: '20px' }}>
                <div style={{ width: '100%', height: '160px', borderRadius: '12px', overflow: 'hidden', marginBottom: '14px' }}>
                  <img src={activeProperty.images[0]} alt={activeProperty.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>

                <span className="badge badge-emerald" style={{ marginBottom: '8px' }}>
                  {activeProperty.bhk} • {activeProperty.type}
                </span>

                <h3 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '6px' }}>{activeProperty.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                  {activeProperty.address}
                </p>

                <div style={{ fontSize: '18px', fontWeight: 900, color: '#FF735A', marginBottom: '12px' }}>
                  ₹{activeProperty.rent.toLocaleString('en-IN')} <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>/ month</span>
                </div>

                <div style={{ background: 'rgba(10,13,20,0.6)', padding: '10px', borderRadius: '8px', marginBottom: '16px', fontSize: '12px', color: '#34D399' }}>
                  📏 Distance to {selectedCollege.name}: <b>
                    {getDistanceKm(selectedCollege.lat, selectedCollege.lng, activeProperty.coordinates?.lat || 28.4578, activeProperty.coordinates?.lng || 77.5005)} KM
                  </b>
                </div>

                <Link to={`/flat/${activeProperty.id}`} className="btn btn-primary" style={{ width: '100%', fontSize: '13px' }}>
                  View Full Details <ChevronRight size={16} />
                </Link>
              </div>
            ) : (
              <div className="glass-panel" style={{ padding: '20px', textAlign: 'center' }}>
                Select a marker on the map to inspect property details.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
