import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { calculateLocalCompatibility } from '../services/aiService';
import { Send, Paperclip, Check, CheckCheck, Sparkles, ShieldCheck } from 'lucide-react';

function Avatar({ name, src, size = 44 }) {
  if (src && !src.includes('photo-1534528741775')) {
    return (
      <img
        src={src}
        alt={name}
        style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
      />
    );
  }
  const initial = (name || '?').trim().charAt(0).toUpperCase();
  const hue = [...(name || '')].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 800,
        color: '#fff',
        fontSize: size * 0.4,
        background: `hsl(${hue} 55% 38%)`,
      }}
    >
      {initial}
    </div>
  );
}

const fileToDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const timeOf = (m) =>
  m.createdAt
    ? new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : m.timestamp || '';

export default function ChatPage() {
  const {
    contacts,
    messages,
    sendMessage,
    sendTyping,
    activeChatUserId,
    setActiveChatUserId,
    onlineIds,
    typingFrom,
    chatLoading,
  } = useData();
  const { user: currentUser, token } = useAuth();

  const [inputText, setInputText] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const feedRef = useRef(null);
  const lastTypingSent = useRef(0);

  const activeTarget = contacts.find((c) => c.id === activeChatUserId) || contacts[0];

  useEffect(() => {
    if (feedRef.current) feedRef.current.scrollTop = feedRef.current.scrollHeight;
  }, [messages.length, activeTarget?.id]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!activeTarget || (!inputText.trim() && !selectedImage)) return;
    const text = inputText;
    const image = selectedImage;
    setInputText('');
    setSelectedImage(null);
    await sendMessage(activeTarget.id, text, image);
  };

  const handleTyping = (e) => {
    setInputText(e.target.value);
    const now = Date.now();
    if (activeTarget && now - lastTypingSent.current > 1000) {
      lastTypingSent.current = now;
      sendTyping(activeTarget.id);
    }
  };

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      alert('Please choose an image smaller than 1.5 MB.');
      return;
    }
    setSelectedImage(await fileToDataUrl(file));
  };

  const matchOf = (target) => {
    try {
      return calculateLocalCompatibility(currentUser, target).overallScore;
    } catch {
      return 80;
    }
  };

  // ---------- Not logged in ----------
  if (!token) {
    return (
      <div style={{ padding: '60px 0' }}>
        <div className="container">
          <div className="glass-panel" style={{ padding: 40, textAlign: 'center' }}>
            <h2 style={{ color: '#FFF', marginBottom: 8 }}>Sign in to chat</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
              Create an account or sign in to message other FlatMate users.
            </p>
            <Link to="/auth" className="btn btn-primary" style={{ padding: '10px 22px' }}>
              Sign In
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ---------- Nobody else registered yet ----------
  if (!activeTarget) {
    return (
      <div style={{ padding: '60px 0' }}>
        <div className="container">
          <div className="glass-panel" style={{ padding: 40, textAlign: 'center' }}>
            <h2 style={{ color: '#FFF', marginBottom: 8 }}>No one to chat with yet</h2>
            <p style={{ color: 'var(--text-muted)' }}>
              Other users will appear here as soon as they sign up on FlatMate.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const isOnline = onlineIds.includes(activeTarget.id);
  const isTyping = typingFrom === activeTarget.id;

  return (
    <div style={{ padding: '30px 0 60px' }}>
      <style>{`
        .chat-shell {
          display: grid;
          grid-template-columns: 300px minmax(0, 1fr);
          height: 680px;
          overflow: hidden;
          padding: 0;
        }
        .chat-sidebar { min-width: 0; }
        .chat-main { min-width: 0; }
        .chat-openers::-webkit-scrollbar { height: 4px; }
        .chat-bubble-row { flex-shrink: 0; }
        @media (max-width: 800px) {
          .chat-shell {
            grid-template-columns: 1fr;
            grid-template-rows: 150px minmax(0, 1fr);
            height: 85vh;
          }
          .chat-sidebar { border-right: none !important; border-bottom: 1px solid var(--border-subtle); }
          .chat-ai-badge { display: none !important; }
        }
      `}</style>

      <div className="container">
        <div className="glass-panel chat-shell">

          {/* LEFT: REAL USERS */}
          <div
            className="chat-sidebar"
            style={{
              borderRight: '1px solid var(--border-subtle)',
              background: 'rgba(10,13,20,0.6)',
              display: 'flex',
              flexDirection: 'column',
              minHeight: 0,
            }}
          >
            <div style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)', fontWeight: 800, color: '#FFF', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={18} color="#FF735A" /> FlatMate Conversations
            </div>

            <div style={{ overflowY: 'auto', flex: 1, minHeight: 0 }}>
              {contacts.map((target) => {
                const isSelected = target.id === activeTarget.id;
                const online = onlineIds.includes(target.id);
                return (
                  <div
                    key={target.id}
                    onClick={() => setActiveChatUserId(target.id)}
                    style={{
                      padding: '14px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      cursor: 'pointer',
                      background: isSelected ? 'rgba(255,90,60,0.15)' : 'transparent',
                      borderLeft: isSelected ? '3px solid #FF5A3C' : '3px solid transparent',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <div style={{ position: 'relative', flexShrink: 0 }}>
                      <Avatar name={target.name} src={target.avatar} />
                      <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: online ? '#34D399' : '#4B5563', position: 'absolute', bottom: 0, right: 0, border: '2px solid #0A0D14' }} />
                    </div>

                    <div style={{ overflow: 'hidden', flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                        <h4 style={{ fontSize: '14px', color: '#FFF', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {target.name}
                        </h4>
                        {target.unreadCount > 0 ? (
                          <span style={{ fontSize: '10px', background: '#FF5A3C', color: '#FFF', padding: '1px 7px', borderRadius: '999px', fontWeight: 800, flexShrink: 0 }}>
                            {target.unreadCount}
                          </span>
                        ) : (
                          <span style={{ fontSize: '10px', background: 'rgba(78,205,196,0.2)', color: '#4ECDC4', padding: '1px 6px', borderRadius: '4px', fontWeight: 800, flexShrink: 0 }}>
                            {matchOf(target)}%
                          </span>
                        )}
                      </div>
                      <p style={{ fontSize: '12px', color: target.unreadCount > 0 ? '#FFF' : 'var(--text-muted)', fontWeight: target.unreadCount > 0 ? 700 : 400, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {target.lastMessage || target.organization || 'Say hello 👋'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: CONVERSATION */}
          <div
            className="chat-main"
            style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0, background: '#0D111A' }}
          >
            {/* Header */}
            <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border-subtle)', background: 'rgba(18,24,36,0.8)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', minWidth: 0 }}>
                <Avatar name={activeTarget.name} src={activeTarget.avatar} size={40} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <h3 style={{ fontSize: '15px', color: '#FFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {activeTarget.name}
                    </h3>
                    {activeTarget.verified && <ShieldCheck size={14} color="#34D399" />}
                  </div>
                  <div style={{ fontSize: '11px', color: isTyping || isOnline ? '#34D399' : 'var(--text-muted)' }}>
                    {isTyping ? 'typing…' : isOnline ? '● Online now' : '○ Offline'}
                  </div>
                </div>
              </div>

              <div className="badge badge-primary chat-ai-badge" style={{ fontSize: '12px', padding: '6px 12px', flexShrink: 0, whiteSpace: 'nowrap' }}>
                <Sparkles size={13} /> AI Match: {matchOf(activeTarget)}%
              </div>
            </div>

            {/* Quick openers */}
            <div
              className="chat-openers"
              style={{ padding: '8px 16px', background: 'rgba(10,13,20,0.5)', borderBottom: '1px solid var(--border-subtle)', display: 'flex', gap: '8px', overflowX: 'auto', flexShrink: 0, minWidth: 0 }}
            >
              <span style={{ fontSize: '11px', color: 'var(--text-dim)', alignSelf: 'center', whiteSpace: 'nowrap', fontWeight: 700 }}>
                Quick Openers:
              </span>
              {[
                'Hey! Are you looking for a room near Knowledge Park III?',
                `Saw our AI match score of ${matchOf(activeTarget)}%! Let's connect.`,
                'Free to visit a flat together this Saturday?',
              ].map((txt, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => sendMessage(activeTarget.id, txt)}
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-muted)',
                    fontSize: '11px',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  💬 {txt}
                </button>
              ))}
            </div>

            {/* Messages */}
            <div
              ref={feedRef}
              style={{ flex: 1, minHeight: 0, padding: '20px', overflowY: 'auto', overflowX: 'hidden', display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              {!chatLoading && messages.length === 0 && (
                <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--text-muted)', fontSize: 14 }}>
                  No messages yet. Say hi to {activeTarget.name.split(' ')[0]} 👋
                </div>
              )}

              {messages.map((msg) => {
                const isMe = msg.senderId === currentUser.id;
                return (
                  <div
                    key={msg.id}
                    className="chat-bubble-row"
                    style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start' }}
                  >
                    <div
                      style={{
                        maxWidth: '70%',
                        minWidth: 0,
                        background: isMe ? 'linear-gradient(135deg, #FF5A3C, #E03E22)' : 'rgba(22,30,46,0.9)',
                        color: '#FFF',
                        padding: '12px 16px',
                        borderRadius: isMe ? '16px 16px 2px 16px' : '16px 16px 16px 2px',
                        boxShadow: '0 4px 14px rgba(0,0,0,0.3)',
                        fontSize: '14px',
                        lineHeight: '1.5',
                        wordBreak: 'break-word',
                        overflowWrap: 'anywhere',
                        opacity: msg.pending ? 0.7 : 1,
                      }}
                    >
                      {msg.image && (
                        <img src={msg.image} alt="" style={{ width: '100%', borderRadius: '8px', marginBottom: '8px' }} />
                      )}
                      {msg.text && <div>{msg.text}</div>}
                      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '4px', fontSize: '10px', opacity: 0.8, marginTop: '4px' }}>
                        {msg.pending ? 'Sending…' : timeOf(msg)}
                        {isMe && !msg.pending &&
                          (msg.isRead ? <CheckCheck size={12} color="#9FF0D5" /> : <Check size={12} />)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSend}
              style={{ padding: '16px', background: 'rgba(10,13,20,0.9)', borderTop: '1px solid var(--border-subtle)', display: 'flex', gap: '10px', alignItems: 'center', flexShrink: 0 }}
            >
              <label style={{ cursor: 'pointer', color: 'var(--text-muted)', flexShrink: 0 }} title="Attach Image (max 1.5 MB)">
                <Paperclip size={20} />
                <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
              </label>

              {selectedImage && (
                <span className="badge badge-emerald" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
                  Image Selected
                </span>
              )}

              <input
                type="text"
                className="form-input"
                placeholder={`Message ${activeTarget.name}...`}
                value={inputText}
                onChange={handleTyping}
                style={{ flex: 1, minWidth: 0, background: '#121824', borderRadius: '999px', padding: '10px 18px' }}
              />

              <button type="submit" className="btn btn-primary" style={{ borderRadius: '50%', width: '42px', height: '42px', padding: 0, flexShrink: 0 }}>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}