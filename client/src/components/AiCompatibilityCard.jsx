import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getAiCompatibilityScore } from '../services/aiService';
import { Sparkles, AlertTriangle, CheckCircle, MessageSquare, Heart, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';

export default function AiCompatibilityCard({ targetUser }) {
  const { user: currentUser, apiKey, toggleSaveRoommate, savedRoommates } = useAuth();
  const { setActiveChatUserId } = useData();
  const [matchResult, setMatchResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const isSaved = savedRoommates.includes(targetUser.id);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    getAiCompatibilityScore(currentUser, targetUser, apiKey).then(res => {
      if (isMounted) {
        setMatchResult(res);
        setLoading(false);
      }
    });
    return () => { isMounted = false; };
  }, [currentUser, targetUser, apiKey]);

  if (loading || !matchResult) {
    return (
      <div className="glass-card" style={{ padding: '24px', textAlign: 'center' }}>
        <div className="animate-glow" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#FF735A', fontSize: '14px' }}>
          <Sparkles size={18} className="animate-spin" /> AI Analyzing Compatibility...
        </div>
      </div>
    );
  }

  const { overallScore, rating, breakdown, reasons, conflicts, recommendation } = matchResult;

  const handleStartChat = () => {
    setActiveChatUserId(targetUser.id);
    navigate('/chat');
  };

  return (
    <div className="glass-card" style={{ padding: '24px', position: 'relative', overflow: 'hidden' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
          <img 
            src={targetUser.avatar} 
            alt={targetUser.name} 
            style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--accent-primary)' }}
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 700 }}>{targetUser.name}</h3>
              {targetUser.verified && (
                <ShieldCheck size={16} color="#34D399" title="Verified Profile" />
              )}
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              {targetUser.occupation} • {targetUser.organization}
            </p>
            <p style={{ fontSize: '12px', color: 'var(--accent-secondary)', marginTop: '2px', fontWeight: 600 }}>
              Budget: ₹{targetUser.budget?.toLocaleString('en-IN')}/mo • {targetUser.preferredArea}
            </p>
          </div>
        </div>

        {/* Circular Overall Score Pill */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(255,90,60,0.2), rgba(78,205,196,0.2))',
          border: '1px solid rgba(255,90,60,0.4)',
          borderRadius: '16px',
          padding: '8px 14px',
          textAlign: 'center',
          minWidth: '80px'
        }}>
          <div style={{ fontSize: '22px', fontWeight: 900, color: '#FF735A', fontFamily: 'var(--font-display)' }}>
            {overallScore}%
          </div>
          <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', fontWeight: 700 }}>
            Match
          </div>
        </div>
      </div>

      {/* Bio */}
      <p style={{ fontSize: '13.5px', color: '#D1D5DB', marginBottom: '18px', lineHeight: '1.5', fontStyle: 'italic' }}>
        "{targetUser.bio}"
      </p>

      {/* Sub-scores breakdown */}
      <div style={{ background: 'rgba(10,13,20,0.6)', borderRadius: '12px', padding: '14px', marginBottom: '18px' }}>
        <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '10px' }}>
          AI Attribute Breakdown
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 20px' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
              <span>Budget Match</span>
              <span style={{ fontWeight: 700, color: '#FF735A' }}>{breakdown.budgetMatch}%</span>
            </div>
            <div style={{ height: '5px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${breakdown.budgetMatch}%`, background: '#FF5A3C' }} />
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
              <span>Lifestyle</span>
              <span style={{ fontWeight: 700, color: '#4ECDC4' }}>{breakdown.lifestyleMatch}%</span>
            </div>
            <div style={{ height: '5px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${breakdown.lifestyleMatch}%`, background: '#4ECDC4' }} />
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
              <span>Habits & Hygiene</span>
              <span style={{ fontWeight: 700, color: '#A78BFA' }}>{breakdown.habitsMatch}%</span>
            </div>
            <div style={{ height: '5px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${breakdown.habitsMatch}%`, background: '#8B5CF6' }} />
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
              <span>Personality</span>
              <span style={{ fontWeight: 700, color: '#34D399' }}>{breakdown.personalityMatch}%</span>
            </div>
            <div style={{ height: '5px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${breakdown.personalityMatch}%`, background: '#10B981' }} />
            </div>
          </div>
        </div>
      </div>

      {/* AI Reasons & Conflict Callouts */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
        {reasons.slice(0, 2).map((r, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: '#34D399' }}>
            <CheckCircle size={14} /> {r}
          </div>
        ))}
        {conflicts.slice(0, 1).map((c, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: '#FBBF24' }}>
            <AlertTriangle size={14} /> AI Flag: {c}
          </div>
        ))}
      </div>

      {/* Action Footer */}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
        <button 
          onClick={handleStartChat}
          className="btn btn-primary" 
          style={{ flex: 1, padding: '10px', fontSize: '13px' }}
        >
          <MessageSquare size={16} /> Chat & Connect
        </button>

        <button 
          onClick={() => toggleSaveRoommate(targetUser.id)}
          className="btn btn-secondary" 
          style={{ padding: '10px', color: isSaved ? '#FF5A3C' : 'var(--text-muted)' }}
          title={isSaved ? 'Saved Roommate' : 'Save Roommate'}
        >
          <Heart size={18} fill={isSaved ? '#FF5A3C' : 'none'} />
        </button>
      </div>
    </div>
  );
}
