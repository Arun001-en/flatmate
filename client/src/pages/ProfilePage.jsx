import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Trash2, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

// Shrinks the photo to 256x256 so it stays small in MongoDB
function resizeImage(file, size = 256) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const side = Math.min(img.width, img.height);
      const sx = (img.width - side) / 2;
      const sy = (img.height - side) / 2;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      canvas.getContext('2d').drawImage(img, sx, sy, side, side, 0, 0, size, size);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = reject;
    img.src = url;
  });
}

export default function ProfilePage() {
  const { user, token, updateProfile } = useAuth();
  const fileRef = useRef(null);
  const [msg, setMsg] = useState('');
  const [form, setForm] = useState({
    name: user.name || '',
    age: user.age || '',
    gender: user.gender || 'Male',
    organization: user.organization || '',
    budget: user.budget || '',
    bio: user.bio || '',
  });

  if (!token) {
    return (
      <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}>
        <h2 style={{ color: '#FFF' }}>Sign in to edit your profile</h2>
        <Link
          to="/auth"
          className="btn btn-primary"
          style={{ marginTop: 16, display: 'inline-block', padding: '10px 22px' }}
        >
          Sign In
        </Link>
      </div>
    );
  }

  const hasPhoto =
    user.avatar &&
    !user.avatar.includes('ui-avatars.com') &&
    !user.avatar.includes('photo-1534528741775');

  const preview = hasPhoto
    ? user.avatar
    : `https://ui-avatars.com/api/?background=FF5A3C&color=fff&bold=true&size=256&name=${encodeURIComponent(user.name || 'U')}`;

  const flash = (text) => {
    setMsg(text);
    setTimeout(() => setMsg(''), 2500);
  };

  const onPick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) return flash('Please choose an image file');
    try {
      const dataUrl = await resizeImage(file);
      updateProfile({ avatar: dataUrl });
      flash('Photo updated ✓');
    } catch {
      flash('Could not read that image');
    }
  };

  const removePhoto = () => {
    updateProfile({ avatar: '' });
    flash('Photo removed');
  };

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const save = (e) => {
    e.preventDefault();
    updateProfile({
      name: form.name.trim() || user.name,
      age: Number(form.age) || undefined,
      gender: form.gender,
      organization: form.organization,
      budget: Number(form.budget) || undefined,
      bio: form.bio,
    });
    flash('Profile saved ✓');
  };

  const input = {
    width: '100%',
    boxSizing: 'border-box',
    padding: '12px 14px',
    borderRadius: 10,
    border: '1px solid #2a3142',
    background: '#0f1420',
    color: '#fff',
    fontSize: 14,
  };
  const label = {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--text-muted)',
    marginBottom: 4,
    display: 'block',
  };

  return (
    <div style={{ padding: '40px 0 60px' }}>
      <div className="container" style={{ maxWidth: 560 }}>
        <div className="glass-panel" style={{ padding: 28 }}>
          <h2 style={{ color: '#FFF', margin: '0 0 20px' }}>My Profile</h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
            <img
              src={preview}
              alt={user.name}
              style={{
                width: 96,
                height: 96,
                borderRadius: '50%',
                objectFit: 'cover',
                border: '3px solid var(--accent-primary)',
              }}
            />
            <div style={{ display: 'grid', gap: 8 }}>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={onPick}
                style={{ display: 'none' }}
              />
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => fileRef.current.click()}
                style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 6 }}
              >
                <Camera size={16} /> {hasPhoto ? 'Change photo' : 'Upload photo'}
              </button>
              {hasPhoto && (
                <button
                  type="button"
                  onClick={removePhoto}
                  className="role-btn"
                  style={{ justifyContent: 'center' }}
                >
                  <Trash2 size={14} /> Remove
                </button>
              )}
            </div>
          </div>

          <form onSubmit={save} style={{ display: 'grid', gap: 14 }}>
            <div>
              <label style={label}>Full name</label>
              <input style={input} name="name" value={form.name} onChange={onChange} required />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label style={label}>Age</label>
                <input style={input} type="number" name="age" value={form.age} onChange={onChange} />
              </div>
              <div>
                <label style={label}>Gender</label>
                <select style={input} name="gender" value={form.gender} onChange={onChange}>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div>
              <label style={label}>College / Company</label>
              <input
                style={input}
                name="organization"
                value={form.organization}
                onChange={onChange}
                placeholder="Galgotias University"
              />
            </div>

            <div>
              <label style={label}>Monthly budget (₹)</label>
              <input style={input} type="number" name="budget" value={form.budget} onChange={onChange} />
            </div>

            <div>
              <label style={label}>About me</label>
              <textarea
                style={{ ...input, minHeight: 80, resize: 'vertical' }}
                name="bio"
                value={form.bio}
                onChange={onChange}
              />
            </div>

            <button
              className="btn btn-primary"
              type="submit"
              style={{ padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
            >
              <Save size={16} /> Save profile
            </button>

            {msg && <div style={{ color: '#34D399', fontSize: 13 }}>{msg}</div>}

            <Link to="/quiz" style={{ color: '#FF735A', fontSize: 13 }}>
              Edit lifestyle quiz →
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}