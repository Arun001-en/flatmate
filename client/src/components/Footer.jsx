import { Sparkles, MapPin, Shield, BookOpen, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{
      background: '#070A0F',
      borderTop: '1px solid var(--border-subtle)',
      padding: '60px 0 30px',
      marginTop: '80px'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '40px',
          marginBottom: '50px'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: 'var(--accent-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Sparkles size={18} color="#FFF" />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '20px', color: '#FFF' }}>
                FlatMate
              </span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '13.5px', lineHeight: 1.6 }}>
              AI-Powered roommate matching and verified accommodation discovery engine tailored for Greater Noida campus communities.
            </p>
          </div>

          <div>
            <h4 style={{ color: '#FFF', fontSize: '15px', marginBottom: '16px' }}>College Campus Hubs</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px' }}>
              <li><Link to="/flats?college=galgotias" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Galgotias University (KP 3)</Link></li>
              <li><Link to="/flats?college=sharda" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Sharda University (KP 3)</Link></li>
              <li><Link to="/flats?college=bennett" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Bennett University (Tech Zone 4)</Link></li>
              <li><Link to="/flats?college=gniot" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>GNIOT Group (KP 2)</Link></li>
              <li><Link to="/flats?college=glbajaj" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>GL Bajaj Institute (KP 2)</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#FFF', fontSize: '15px', marginBottom: '16px' }}>Key Sectors</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px' }}>
              <li><Link to="/map?area=Knowledge+Park+III" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Knowledge Park III</Link></li>
              <li><Link to="/map?area=Pari+Chowk" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Pari Chowk & Delta 1</Link></li>
              <li><Link to="/map?area=Tech+Zone+4" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Tech Zone 4 & Gaur City</Link></li>
              <li><Link to="/map?area=Sector+150" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Sector 150 Express Hub</Link></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#FFF', fontSize: '15px', marginBottom: '16px' }}>AI & Safety Tools</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px' }}>
              <li><Link to="/quiz" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Take Lifestyle Quiz</Link></li>
              <li><Link to="/ai-hub" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>AI Budget Advisor</Link></li>
              <li><Link to="/ai-hub" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Relocation Safety Checklist</Link></li>
              <li><Link to="/chat" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Secure Chat Engine</Link></li>
            </ul>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          fontSize: '13px',
          color: 'var(--text-dim)'
        }}>
          <div>
            © 2026 FlatMate Greater Noida Inc. All rights reserved. Powered by Gemini AI.
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Safety Guidelines</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
