import { useState } from 'react';
import { useData } from '../context/DataContext';
import { 
  ShieldCheck, 
  Users, 
  Building, 
  MessageSquare, 
  Sparkles, 
  DollarSign, 
  AlertTriangle, 
  Check, 
  Trash2, 
  Ban,
  TrendingUp,
  Sliders
} from 'lucide-react';

export default function AdminPanelPage() {
  const { listings, roommates, adminStats, toggleApproveListing, deleteListing } = useData();
  const [activeTab, setActiveTab] = useState('listings'); // 'listings', 'users', 'reports', 'analytics'
  const [userList, setUserList] = useState(roommates);

  const toggleUserSuspend = (id) => {
    setUserList(prev => prev.map(u => {
      if (u.id === id) {
        return { ...u, verified: !u.verified };
      }
      return u;
    }));
  };

  return (
    <div style={{ padding: '40px 0 80px' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <div>
            <div className="badge badge-emerald" style={{ marginBottom: '8px' }}>
              <ShieldCheck size={14} /> Greater Noida Platform Administration
            </div>
            <h1 style={{ fontSize: '32px' }}>FlatMate Admin Control Panel</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
              Moderate listings, verify student profiles, and review system metrics.
            </p>
          </div>
        </div>

        {/* STATS METRIC CARDS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '36px' }}>
          <div className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>Total Registered Users</div>
            <div style={{ fontSize: '24px', fontWeight: 900, color: '#FFF' }}>{adminStats.totalUsers.toLocaleString()}</div>
            <div style={{ fontSize: '11px', color: '#34D399', marginTop: '4px' }}>+12% this month</div>
          </div>

          <div className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>Active Listings</div>
            <div style={{ fontSize: '24px', fontWeight: 900, color: '#FF735A' }}>{listings.length}</div>
            <div style={{ fontSize: '11px', color: '#34D399', marginTop: '4px' }}>Verified Properties</div>
          </div>

          <div className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>AI Matches Generated</div>
            <div style={{ fontSize: '24px', fontWeight: 900, color: '#4ECDC4' }}>{adminStats.matchesMade.toLocaleString()}</div>
            <div style={{ fontSize: '11px', color: '#34D399', marginTop: '4px' }}>94% satisfaction rate</div>
          </div>

          <div className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>Messages Exchanged</div>
            <div style={{ fontSize: '24px', fontWeight: 900, color: '#A78BFA' }}>{adminStats.messagesSent.toLocaleString()}</div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>Real-time chat active</div>
          </div>

          <div className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>Monthly Revenue</div>
            <div style={{ fontSize: '24px', fontWeight: 900, color: '#FBBF24' }}>{adminStats.monthlyRevenue}</div>
            <div style={{ fontSize: '11px', color: '#34D399', marginTop: '4px' }}>Premium Subscriptions</div>
          </div>
        </div>

        {/* TABS HEADER */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '24px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
          <button 
            onClick={() => setActiveTab('listings')} 
            className={`btn ${activeTab === 'listings' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '8px 16px', fontSize: '13px' }}
          >
            <Building size={16} /> Listing Approvals ({listings.length})
          </button>
          <button 
            onClick={() => setActiveTab('users')} 
            className={`btn ${activeTab === 'users' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '8px 16px', fontSize: '13px' }}
          >
            <Users size={16} /> User Moderation ({userList.length})
          </button>
          <button 
            onClick={() => setActiveTab('reports')} 
            className={`btn ${activeTab === 'reports' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '8px 16px', fontSize: '13px' }}
          >
            <AlertTriangle size={16} /> Flagged Reports ({adminStats.flaggedReports})
          </button>
        </div>

        {/* TAB 1: LISTING APPROVALS */}
        {activeTab === 'listings' && (
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Moderate Accommodation Listings</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', color: '#FFF', fontSize: '13.5px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-subtle)', background: 'rgba(10,13,20,0.6)', color: 'var(--text-muted)' }}>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Property Name</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Area / Sector</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Rent</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Owner</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                    <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {listings.map(item => (
                    <tr key={item.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                      <td style={{ padding: '12px', fontWeight: 700 }}>{item.title}</td>
                      <td style={{ padding: '12px', color: 'var(--text-muted)' }}>{item.area}</td>
                      <td style={{ padding: '12px', color: '#FF735A', fontWeight: 800 }}>₹{item.rent.toLocaleString('en-IN')}</td>
                      <td style={{ padding: '12px' }}>{item.ownerName}</td>
                      <td style={{ padding: '12px' }}>
                        {item.verified ? (
                          <span className="badge badge-emerald">Verified</span>
                        ) : (
                          <span className="badge badge-amber">Pending Approval</span>
                        )}
                      </td>
                      <td style={{ padding: '12px', display: 'flex', gap: '8px' }}>
                        <button 
                          onClick={() => toggleApproveListing(item.id)}
                          className="btn btn-secondary" 
                          style={{ padding: '6px 10px', fontSize: '12px', color: item.verified ? '#FBBF24' : '#34D399' }}
                        >
                          <Check size={14} /> {item.verified ? 'Unverify' : 'Approve'}
                        </button>
                        <button 
                          onClick={() => deleteListing(item.id)}
                          className="btn btn-secondary" 
                          style={{ padding: '6px 10px', fontSize: '12px', color: '#EF4444' }}
                        >
                          <Trash2 size={14} /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: USER MODERATION */}
        {activeTab === 'users' && (
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Manage Registered Students & Landlords</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {userList.map(u => (
                <div key={u.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(10,13,20,0.5)', padding: '14px 18px', borderRadius: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <img src={u.avatar} alt={u.name} style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                      <h4 style={{ fontSize: '15px', color: '#FFF' }}>{u.name}</h4>
                      <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{u.occupation} • {u.organization}</p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    {u.verified ? (
                      <span className="badge badge-emerald">Verified Badge</span>
                    ) : (
                      <span className="badge badge-amber">Unverified</span>
                    )}
                    <button 
                      onClick={() => toggleUserSuspend(u.id)}
                      className="btn btn-secondary" 
                      style={{ padding: '6px 12px', fontSize: '12px' }}
                    >
                      <Ban size={14} /> {u.verified ? 'Suspend User' : 'Grant Verified'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: FLAGGED REPORTS */}
        {activeTab === 'reports' && (
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Reported Content & Chat Escalations</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', padding: '14px', borderRadius: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <b style={{ color: '#F87171', fontSize: '14px' }}>Fake Rent Listing Report</b>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Today, 11:20 AM</span>
                </div>
                <p style={{ fontSize: '13px', color: '#D1D5DB' }}>
                  User reported listing "Cheap 2BHK Pari Chowk" asking for advance token before visit.
                </p>
                <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
                  <button className="btn btn-primary" style={{ padding: '4px 10px', fontSize: '12px' }}>Remove Listing</button>
                  <button className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: '12px' }}>Dismiss Report</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
