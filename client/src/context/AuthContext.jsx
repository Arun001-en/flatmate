import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const API_BASE = 'http://localhost:5000/api/auth';

const GUEST_USER = {
  id: null,
  name: 'Guest',
  email: '',
  role: 'guest',
  userType: 'Student',
  avatar: 'https://ui-avatars.com/api/?background=FF5A3C&color=fff&name=G',
};

const readJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('flatmate_token') || null);

  // Only trust a saved user if a real login token exists (clears old demo users)
  const [user, setUser] = useState(() => {
    const hasToken = !!localStorage.getItem('flatmate_token');
    return hasToken ? readJSON('flatmate_user', GUEST_USER) : GUEST_USER;
  });

  const [authError, setAuthError] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [savedListings, setSavedListings] = useState(() => readJSON('flatmate_saved_listings', []));
  const [savedRoommates, setSavedRoommates] = useState(() => readJSON('flatmate_saved_roommates', []));
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('flatmate_gemini_key') || '');

  useEffect(() => {
    localStorage.setItem('flatmate_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    if (token) localStorage.setItem('flatmate_token', token);
    else localStorage.removeItem('flatmate_token');
  }, [token]);

  useEffect(() => {
    localStorage.setItem('flatmate_saved_listings', JSON.stringify(savedListings));
  }, [savedListings]);

  useEffect(() => {
    localStorage.setItem('flatmate_saved_roommates', JSON.stringify(savedRoommates));
  }, [savedRoommates]);

  useEffect(() => {
    localStorage.setItem('flatmate_gemini_key', apiKey);
  }, [apiKey]);

  // Apply a user coming from the server
  const applyServerUser = (u) => {
    setUser(u);
    setSavedListings((prev) => [...new Set([...(u.savedListings || []), ...prev])]);
    setSavedRoommates((prev) => [...new Set([...(u.savedRoommates || []), ...prev])]);
  };

  // On app load: refresh the profile from the database
  useEffect(() => {
    if (!token) return;
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.status === 401) {
          setUser(GUEST_USER);
          setToken(null);
          return;
        }
        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        }
      } catch {
        /* server offline: keep the cached user */
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const authRequest = async (path, body) => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const res = await fetch(`${API_BASE}/${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed');

      setToken(data.token);
      applyServerUser(data.user);
      return { success: true, user: data.user };
    } catch (err) {
      const message =
        err instanceof TypeError
          ? 'Cannot reach the server. Is the backend running on port 5000?'
          : err.message;
      setAuthError(message);
      return { success: false, error: message };
    } finally {
      setAuthLoading(false);
    }
  };

  const register = ({ name, email, password, role, userType }) =>
    authRequest('register', { name, email, password, role, userType });

  const login = (email, password, role = 'user') =>
    authRequest('login', { email, password, role });

  const logout = () => {
    setUser(GUEST_USER);
    setToken(null);
    setSavedListings([]);
    setSavedRoommates([]);
  };

  // Save changes to MongoDB (only when logged in)
  const syncProfile = async (fields) => {
    if (!token) return;
    try {
      await fetch(`${API_BASE}/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(fields),
      });
    } catch (e) {
      console.warn('Profile sync failed:', e.message);
    }
  };

  // Demo-only: changes the role in the browser, not in the database
  const switchRole = (newRole) => {
    if (newRole === 'guest') {
      setUser(GUEST_USER);
      return;
    }
    setUser((prev) => ({
      ...(prev.role === 'guest' ? { ...prev, name: 'Demo User' } : prev),
      role: newRole,
    }));
  };

  const updateProfile = (updatedFields) => {
    setUser((prev) => ({ ...prev, ...updatedFields }));
    syncProfile(updatedFields);
  };

  const updateLifestyle = (lifestyleFields) => {
    setUser((prev) => ({
      ...prev,
      lifestyle: { ...(prev.lifestyle || {}), ...lifestyleFields },
    }));
    syncProfile({ lifestyle: lifestyleFields });
  };

  const toggleSaveListing = (listingId) => {
    const next = savedListings.includes(listingId)
      ? savedListings.filter((id) => id !== listingId)
      : [...savedListings, listingId];
    setSavedListings(next);
    syncProfile({ savedListings: next });
  };

  const toggleSaveRoommate = (userId) => {
    const next = savedRoommates.includes(userId)
      ? savedRoommates.filter((id) => id !== userId)
      : [...savedRoommates, userId];
    setSavedRoommates(next);
    syncProfile({ savedRoommates: next });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        authError,
        authLoading,
        register,
        login,
        logout,
        switchRole,
        updateProfile,
        updateLifestyle,
        savedListings,
        savedRoommates,
        toggleSaveListing,
        toggleSaveRoommate,
        apiKey,
        setApiKey,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}