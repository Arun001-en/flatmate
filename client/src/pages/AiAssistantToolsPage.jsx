import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { generateAreaBudgetAdvice, generateRelocationSafetyChecklist } from '../services/aiService';
import { Sparkles, Key, DollarSign, ShieldCheck, CheckCircle, ArrowRight, Compass, HelpCircle } from 'lucide-react';
import { GREATER_NOIDA_COLLEGES } from '../data/mockData';

export default function AiAssistantToolsPage() {
  const { apiKey, setApiKey } = useAuth();
  const [inputKey, setInputKey] = useState(apiKey);
  const [keySaved, setKeySaved] = useState(false);

  // Budget advice state
  const [userBudget, setUserBudget] = useState(10000);
  const [userCollege, setUserCollege] = useState('Galgotias University');
  const [adviceResult, setAdviceResult] = useState(generateAreaBudgetAdvice(10000, 'Galgotias University'));

  // Safety checklist state
  const safetyChecklist = generateRelocationSafetyChecklist('Female', 'Knowledge Park III');

  const handleSaveKey = (e) => {
    e.preventDefault();
    setApiKey(inputKey);
    setKeySaved(true);
    setTimeout(() => setKeySaved(false), 2500);
  };

  const handleCalculateAdvice = (e) => {
    e.preventDefault();
    const res = generateAreaBudgetAdvice(userBudget, userCollege);
    setAdviceResult(res);
  };

  return (
    <div style={{ padding: '40px 0 80px' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        {/* Title */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="badge badge-primary" style={{ marginBottom: '8px' }}>
            <Sparkles size={14} /> Powered by Gemini AI
          </span>
          <h1 style={{ fontSize: '34px', marginBottom: '8px' }}>FlatMate AI Assistance Suite</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
            Smart budget sector recommendations, relocation safety checklists, and Gemini API settings.
          </p>
        </div>

        {/* SECTION 1: GEMINI API KEY SETUP */}
        <div className="glass-panel" style={{ padding: '24px', marginBottom: '32px', border: '1px solid rgba(255,90,60,0.3)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <Key size={20} color="#FF735A" />
            <h3 style={{ fontSize: '18px', color: '#FFF' }}>Google Gemini API Key (Optional)</h3>
          </div>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px', lineHeight: '1.5' }}>
            FlatMate includes a built-in neural compatibility engine. Optionally input your custom Google Gemini API Key to enable live cloud LLM processing for roommate match reasoning and listing summaries.
          </p>

          <form onSubmit={handleSaveKey} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <input 
              type="password" 
              className="form-input" 
              placeholder="Paste your Gemini API key (AIzaSy...)" 
              value={inputKey} 
              onChange={(e) => setInputKey(e.target.value)} 
              style={{ flex: 1, minWidth: '260px' }}
            />
            <button type="submit" className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '13px' }}>
              Save Key Settings
            </button>
          </form>

          {keySaved && (
            <div style={{ fontSize: '12px', color: '#34D399', marginTop: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CheckCircle size={14} /> API Key updated in browser storage!
            </div>
          )}
        </div>

        {/* SECTION 2: AI BUDGET & SECTOR ADVISOR */}
        <div className="glass-panel" style={{ padding: '28px', marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <Compass size={22} color="#4ECDC4" />
            <h3 style={{ fontSize: '20px', color: '#FFF' }}>AI Greater Noida Budget & Area Advisor</h3>
          </div>

          <form onSubmit={handleCalculateAdvice} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '16px', alignItems: 'flex-end', marginBottom: '24px' }}>
            <div className="form-group">
              <label className="form-label">Target Campus</label>
              <select className="form-select" value={userCollege} onChange={(e) => setUserCollege(e.target.value)}>
                {GREATER_NOIDA_COLLEGES.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Monthly Rent Budget: <b>₹{userBudget.toLocaleString('en-IN')}</b></label>
              <input 
                type="range" 
                min="5000" 
                max="25000" 
                step="500" 
                value={userBudget} 
                onChange={(e) => setUserBudget(Number(e.target.value))}
                style={{ accentColor: '#FF5A3C', marginTop: '10px' }}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ height: '42px' }}>
              <Sparkles size={16} /> Get AI Advice
            </button>
          </form>

          {adviceResult && (
            <div style={{ background: 'rgba(10,13,20,0.6)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Recommended Sectors</div>
                  <div style={{ fontSize: '15px', fontWeight: 800, color: '#4ECDC4', marginTop: '4px' }}>
                    {adviceResult.recommendedSectors.join(', ')}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>Estimated Rent Range</div>
                  <div style={{ fontSize: '15px', fontWeight: 800, color: '#FF735A', marginTop: '4px' }}>
                    {adviceResult.avgRent}
                  </div>
                </div>
              </div>

              <div style={{ fontSize: '13px', color: '#D1D5DB', marginBottom: '8px', lineHeight: '1.5' }}>
                <b>🚇 Commute Guidance:</b> {adviceResult.commuteInfo}
              </div>

              <div style={{ fontSize: '13px', color: '#FBBF24', lineHeight: '1.5' }}>
                <b>💡 AI Student Tip:</b> {adviceResult.aiTip}
              </div>
            </div>
          )}
        </div>

        {/* SECTION 3: RELOCATION SAFETY CHECKLIST */}
        <div className="glass-panel" style={{ padding: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <ShieldCheck size={22} color="#FBBF24" />
            <h3 style={{ fontSize: '20px', color: '#FFF' }}>Greater Noida Relocation Safety Checklist</h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '14px' }}>
            {safetyChecklist.map((item, idx) => (
              <div key={idx} style={{ background: 'rgba(10,13,20,0.5)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                <div style={{ fontSize: '14px', fontWeight: 800, color: '#FFF', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CheckCircle size={16} color={item.mandatory ? '#FF5A3C' : '#34D399'} /> {item.title}
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
