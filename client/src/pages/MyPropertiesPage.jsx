
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import {
  Building,
  Plus,
  MapPin,
  IndianRupee,
  Trash2,
  RefreshCw
} from 'lucide-react';

export default function MyPropertiesPage() {
  const {
    myListings,
    listingsLoading,
    listingsError,
    deleteListing,
    refreshListings
  } = useData();

  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    refreshListings();
  }, [refreshListings]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this property?'
    );

    if (confirmed) {
      await deleteListing(id);
    }
  };

  if (user?.role !== 'owner' && user?.role !== 'admin') {
    return (
      <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}>
        <h2>Access Denied</h2>
        <p>Only property owners can access this page.</p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 0 80px' }}>
      <div className="container">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          flexWrap: 'wrap',
          marginBottom: '30px'
        }}>
          <div>
            <h1>My Properties</h1>
            <p style={{ color: 'var(--text-muted)' }}>
              Manage the properties you have listed.
            </p>
          </div>

          <button
            className="btn btn-primary"
            onClick={() => navigate('/add-property')}
          >
            <Plus size={18} /> Add Property
          </button>
        </div>

        {listingsLoading && (
          <p>Loading your properties...</p>
        )}

        {listingsError && (
          <div className="glass-panel" style={{ padding: '20px', marginBottom: '20px' }}>
            <p>{listingsError}</p>
            <button className="btn btn-primary" onClick={refreshListings}>
              <RefreshCw size={16} /> Try Again
            </button>
          </div>
        )}

        {!listingsLoading && !listingsError && myListings.length === 0 && (
          <div className="glass-panel" style={{
            padding: '50px 20px',
            textAlign: 'center'
          }}>
            <Building size={45} />
            <h2 style={{ marginTop: '16px' }}>No Properties Yet</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
              You haven't published any properties yet.
            </p>
            <button
              className="btn btn-primary"
              onClick={() => navigate('/add-property')}
            >
              <Plus size={18} /> List Your First Property
            </button>
          </div>
        )}

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '22px'
        }}>
          {myListings.map((listing) => (
            <div
              key={listing.id}
              className="glass-panel"
              style={{ overflow: 'hidden' }}
            >
              {listing.images?.[0] && (
                <img
                  src={listing.images[0]}
                  alt={listing.title}
                  style={{
                    width: '100%',
                    height: '190px',
                    objectFit: 'cover'
                  }}
                />
              )}

              <div style={{ padding: '20px' }}>
                <h3>{listing.title}</h3>

                <p style={{
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  margin: '10px 0'
                }}>
                  <MapPin size={16} />
                  {listing.area}
                </p>

                <p style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontWeight: 'bold',
                  marginBottom: '10px'
                }}>
                  <IndianRupee size={17} />
                  {Number(listing.rent).toLocaleString('en-IN')} / month
                </p>

                <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>
                  {listing.bhk} · {listing.availableBeds} beds available
                </p>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  <span className="badge badge-primary">
                    {listing.verified ? 'Approved' : 'Pending Approval'}
                  </span>

                  <button
                    className="btn"
                    onClick={() => handleDelete(listing.id)}
                    style={{ color: '#FF5A5A' }}
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
