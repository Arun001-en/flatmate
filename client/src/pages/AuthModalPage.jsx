
import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthModalPage() {
  const { login, register, authLoading } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const requestedRole = params.get('role');
  const initialRole = requestedRole === 'owner' ? 'owner' : 'user';

  const [mode, setMode] = useState(
    params.get('mode') === 'signup' ? 'signup' : 'login'
  );

  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: initialRole,
    userType: 'Student',
  });

  const onChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    setError('');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (mode === 'signup' && form.phone.trim().length < 10) {
      setError('Please enter a valid phone number.');
      return;
    }

    const result =
      mode === 'login'
        ? await login(form.email, form.password)
        : await register({
            name: form.name,
            email: form.email,
            phone: form.phone,
            password: form.password,
            role: form.role,
            userType: form.role === 'user' ? form.userType : 'Property Owner',
          });

    if (!result.success) {
      setError(result.error);
      return;
    }

    const role = result.user.role;

    if (role === 'admin') {
      navigate('/admin');
    } else if (role === 'owner') {
      navigate('/my-properties');
    } else {
      navigate(mode === 'signup' ? '/quiz' : '/matches');
    }
  };

  return (
    <div className="auth-page">
      <style>{`
        .auth-page {
          min-height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 30px 16px;
        }
        .auth-card {
          width: 100%;
          max-width: 420px;
          background: #121824;
          border: 1px solid var(--border-subtle, #232b3d);
          border-radius: 18px;
          padding: 28px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.45);
        }
        .auth-logo {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: linear-gradient(135deg,#FF5A3C,#E03E22);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          margin-bottom: 14px;
        }
        .auth-tabs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: rgba(255,255,255,0.05);
          border-radius: 999px;
          padding: 4px;
          margin: 16px 0 18px;
        }
        .auth-tab {
          border: none;
          background: transparent;
          color: var(--text-muted, #9CA3AF);
          padding: 9px;
          border-radius: 999px;
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
        }
        .auth-tab.on {
          background: rgba(255,90,60,0.2);
          color: #fff;
        }
        .auth-form {
          display: grid;
          gap: 12px;
        }
        .auth-label {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted, #9CA3AF);
          margin-bottom: 4px;
          display: block;
        }
        .auth-input {
          width: 100%;
          box-sizing: border-box;
          padding: 12px 14px;
          border-radius: 10px;
          border: 1px solid #2a3142;
          background: #0f1420;
          color: #fff;
          font-size: 14px;
        }
        .auth-input:focus {
          outline: none;
          border-color: #FF5A3C;
        }
        .auth-error {
          background: rgba(255,80,80,0.12);
          border: 1px solid rgba(255,80,80,0.35);
          color: #ff8a8a;
          padding: 10px 12px;
          border-radius: 10px;
          font-size: 13px;
        }
      `}</style>

      <div className="auth-card">
        <div className="auth-logo">
          <Sparkles size={22} />
        </div>

        <h2 style={{ margin: 0, color: '#fff' }}>
          {mode === 'login'
            ? 'Welcome back'
            : 'Create your FlatMate account'}
        </h2>

        <p style={{
          margin: '6px 0 0',
          color: 'var(--text-muted, #9CA3AF)',
          fontSize: 13
        }}>
          {mode === 'login'
            ? 'Sign in to see your matches, chats and saved flats.'
            : 'Join FlatMate and find your ideal stay in Greater Noida.'}
        </p>

        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab ${mode === 'login' ? 'on' : ''}`}
            onClick={() => switchMode('login')}
          >
            Sign In
          </button>

          <button
            type="button"
            className={`auth-tab ${mode === 'signup' ? 'on' : ''}`}
            onClick={() => switchMode('signup')}
          >
            Sign Up
          </button>
        </div>

        <form className="auth-form" onSubmit={onSubmit}>
          {mode === 'signup' && (
            <>
              <div>
                <label className="auth-label">Full name</label>
                <input
                  className="auth-input"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <label className="auth-label">Phone number</label>
                <input
                  className="auth-input"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={onChange}
                  placeholder="Enter your phone number"
                  minLength={10}
                  maxLength={15}
                  required
                />
              </div>
            </>
          )}

          <div>
            <label className="auth-label">Email</label>
            <input
              className="auth-input"
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="auth-label">Password</label>
            <input
              className="auth-input"
              type="password"
              name="password"
              value={form.password}
              onChange={onChange}
              placeholder="At least 6 characters"
              minLength={6}
              required
            />
          </div>

          {mode === 'signup' && (
            <>
              <div>
                <label className="auth-label">I am registering as</label>
                <select
                  className="auth-input"
                  name="role"
                  value={form.role}
                  onChange={onChange}
                >
                  <option value="user">Student / Roommate seeker</option>
                  <option value="owner">Property Owner</option>
                </select>
              </div>

              {form.role === 'user' && (
                <div>
                  <label className="auth-label">Profile type</label>
                  <select
                    className="auth-input"
                    name="userType"
                    value={form.userType}
                    onChange={onChange}
                  >
                    <option value="Student">Student</option>
                    <option value="Working Professional">
                      Working Professional
                    </option>
                  </select>
                </div>
              )}
            </>
          )}

          {error && <div className="auth-error">{error}</div>}

          <button
            className="btn btn-primary"
            type="submit"
            disabled={authLoading}
            style={{ padding: 12, marginTop: 4 }}
          >
            {authLoading
              ? 'Please wait...'
              : mode === 'login'
                ? 'Sign In'
                : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
