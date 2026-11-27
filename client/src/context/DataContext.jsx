import { createContext, useContext, useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';
import { apiClient } from '../services/apiClient';

const DataContext = createContext();

const API = 'http://localhost:5000/api/messages';
const SOCKET_URL = 'http://localhost:5000';
const AUTH_API = 'http://localhost:5000/api/auth';
const STOCK_PHOTO = 'photo-1534528741775-53994a69daeb';

const toRoommate = (u) => ({
  ...u,
  id: String(u.id || u._id),
  avatar:
    u.avatar && !u.avatar.includes(STOCK_PHOTO)
      ? u.avatar
      : `https://ui-avatars.com/api/?background=FF5A3C&color=fff&bold=true&name=${encodeURIComponent(u.name || 'U')}`,
});

// Normalise a listing coming from MongoDB
const toListing = (l) => ({
  ...l,
  id: String(l.id || l._id),
  owner: String(l.owner?._id || l.owner || ''),
});

const previewOf = (m) => m.text || (m.image ? '📷 Photo' : '');

const sortContacts = (list) =>
  [...list].sort((a, b) => {
    if (a.lastMessageAt && b.lastMessageAt) return new Date(b.lastMessageAt) - new Date(a.lastMessageAt);
    if (a.lastMessageAt) return -1;
    if (b.lastMessageAt) return 1;
    return a.name.localeCompare(b.name);
  });

export function DataProvider({ children }) {
  const { token, user } = useAuth();
  const myId = token ? user?.id : null;

  // ---------- Listings (real, from MongoDB) ----------
  const [listings, setListings] = useState([]);
  const [listingsLoading, setListingsLoading] = useState(true);
  const [listingsError, setListingsError] = useState(null);

  const loadListings = useCallback(async () => {
    try {
      const data = await apiClient.getListings();
      setListings(data.map(toListing));
      setListingsError(null);
    } catch (err) {
      setListingsError(err.message);
    } finally {
      setListingsLoading(false);
    }
  }, []);

  useEffect(() => {
    localStorage.removeItem('flatmate_listings'); // old demo cache
    loadListings();
    const timer = setInterval(loadListings, 60000);
    return () => clearInterval(timer);
  }, [loadListings]);

  const myListings = useMemo(
    () => (myId ? listings.filter((l) => l.owner === String(myId)) : []),
    [listings, myId]
  );

  const [compareListings, setCompareListings] = useState([]);

  // In-memory only for now (there is no reviews API yet)
  const [reviews, setReviews] = useState([]);

  // ---------- Real registered users ----------
  const [roommates, setRoommates] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);

  const loadRoommates = useCallback(async () => {
    if (!token) {
      setRoommates([]);
      return;
    }
    try {
      const res = await fetch(`${AUTH_API}/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const list = await res.json();
        setRoommates(list.map(toRoommate));
      }
    } catch {
      /* server offline */
    }
  }, [token]);

  useEffect(() => {
    loadRoommates();
    const timer = setInterval(loadRoommates, 30000);
    return () => clearInterval(timer);
  }, [loadRoommates]);

  useEffect(() => {
    fetch(`${AUTH_API}/count`)
      .then((r) => r.json())
      .then((d) => setTotalUsers(d.count || 0))
      .catch(() => {});
  }, [roommates.length]);

  // Admin numbers: only real values; the rest stay at zero until they are tracked
  const adminStats = useMemo(
    () => ({
      totalUsers,
      activeListings: listings.length,
      pendingApprovals: listings.filter((l) => !l.verified).length,
      matchesMade: 0,
      messagesSent: 0,
      flaggedReports: 0,
      monthlyRevenue: '—',
    }),
    [totalUsers, listings]
  );

  // ---------- Real chat ----------
  const [contacts, setContacts] = useState([]);
  const [messages, setMessages] = useState([]);
  const [activeChatUserId, setActiveChatUserId] = useState(null);
  const [onlineIds, setOnlineIds] = useState([]);
  const [typingFrom, setTypingFrom] = useState(null);
  const [chatLoading, setChatLoading] = useState(false);

  const socketRef = useRef(null);
  const activeRef = useRef(null);
  const contactsRef = useRef([]);
  const typingTimer = useRef(null);

  useEffect(() => { activeRef.current = activeChatUserId; }, [activeChatUserId]);
  useEffect(() => { contactsRef.current = contacts; }, [contacts]);

  const authHeaders = useCallback(
    () => ({ 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }),
    [token]
  );

  const loadContacts = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch(`${API}/contacts`, { headers: authHeaders() });
      if (res.ok) setContacts(await res.json());
    } catch {
      /* server offline */
    }
  }, [token, authHeaders]);

  useEffect(() => {
    if (!token) {
      setContacts([]);
      setMessages([]);
      setActiveChatUserId(null);
      setOnlineIds([]);
      return;
    }

    loadContacts();

    const socket = io(SOCKET_URL, { auth: { token } });
    socketRef.current = socket;

    socket.on('presence', (ids) => setOnlineIds(ids));

    socket.on('receive_message', (msg) => {
      const isActive = msg.senderId === activeRef.current;

      if (!contactsRef.current.some((c) => c.id === msg.senderId)) {
        loadContacts();
      } else {
        setContacts((prev) =>
          sortContacts(
            prev.map((c) =>
              c.id === msg.senderId
                ? {
                    ...c,
                    lastMessage: previewOf(msg),
                    lastMessageAt: msg.createdAt,
                    unreadCount: isActive ? 0 : (c.unreadCount || 0) + 1,
                  }
                : c
            )
          )
        );
      }

      if (isActive) {
        setMessages((prev) => (prev.some((m) => m.id === msg.id) ? prev : [...prev, msg]));
        fetch(`${API}/${msg.senderId}/read`, {
          method: 'PATCH',
          headers: { Authorization: `Bearer ${token}` },
        }).catch(() => {});
      }
    });

    socket.on('messages_read', ({ by }) => {
      setMessages((prev) => prev.map((m) => (m.receiverId === by ? { ...m, isRead: true } : m)));
    });

    socket.on('user_typing', ({ senderId }) => {
      setTypingFrom(senderId);
      clearTimeout(typingTimer.current);
      typingTimer.current = setTimeout(() => setTypingFrom(null), 2000);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [token, loadContacts]);

  useEffect(() => {
    if (!contacts.length) return;
    if (!contacts.some((c) => c.id === activeChatUserId)) {
      setActiveChatUserId(contacts[0].id);
    }
  }, [contacts, activeChatUserId]);

  useEffect(() => {
    if (!token || !activeChatUserId) {
      setMessages([]);
      return;
    }
    let cancelled = false;
    setMessages([]);
    setChatLoading(true);

    (async () => {
      try {
        const res = await fetch(`${API}/${activeChatUserId}`, { headers: authHeaders() });
        if (res.ok && !cancelled) {
          setMessages(await res.json());
          setContacts((prev) =>
            prev.map((c) => (c.id === activeChatUserId ? { ...c, unreadCount: 0 } : c))
          );
        }
      } catch {
        /* ignore */
      } finally {
        if (!cancelled) setChatLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [token, activeChatUserId, authHeaders]);

  const sendMessage = async (receiverId, text, image = null) => {
    if (!token || !myId) return false;

    const tempId = `tmp-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      {
        id: tempId,
        senderId: myId,
        receiverId,
        text,
        image,
        isRead: false,
        pending: true,
        createdAt: new Date().toISOString(),
      },
    ]);

    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({ receiverId, text, image }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Message failed to send');

      setMessages((prev) => prev.map((m) => (m.id === tempId ? data : m)));
      setContacts((prev) =>
        sortContacts(
          prev.map((c) =>
            c.id === receiverId
              ? { ...c, lastMessage: previewOf(data), lastMessageAt: data.createdAt }
              : c
          )
        )
      );
      return true;
    } catch (err) {
      setMessages((prev) => prev.filter((m) => m.id !== tempId));
      alert(
        err instanceof TypeError
          ? 'Cannot reach the server. Is the backend running on port 5000?'
          : err.message
      );
      return false;
    }
  };

  const sendTyping = (receiverId) => {
    socketRef.current?.emit('typing', { receiverId });
  };

  const unreadCount = contacts.reduce((sum, c) => sum + (c.unreadCount || 0), 0);

  // ---------- Listing actions (all go to the server) ----------
  // add/update THROW on failure so the form can show the error
  const addListing = async (data) => {
    const created = toListing(await apiClient.createListing(data));
    setListings((prev) => [created, ...prev]);
    return created;
  };

  const updateListing = async (id, data) => {
    const updated = toListing(await apiClient.updateListing(id, data));
    setListings((prev) => prev.map((l) => (l.id === id ? updated : l)));
    return updated;
  };

  const deleteListing = async (id) => {
    try {
      await apiClient.deleteListing(id);
      setListings((prev) => prev.filter((l) => l.id !== id));
      return true;
    } catch (err) {
      alert(err.message);
      return false;
    }
  };

  const toggleApproveListing = async (id) => {
    try {
      const updated = toListing(await apiClient.toggleApproveListing(id));
      setListings((prev) => prev.map((l) => (l.id === id ? updated : l)));
      return true;
    } catch (err) {
      alert(err.message);
      return false;
    }
  };

  const toggleCompare = (listingId) => {
    setCompareListings((prev) => {
      if (prev.includes(listingId)) return prev.filter((id) => id !== listingId);
      if (prev.length >= 3) {
        alert('You can compare up to 3 properties at a time.');
        return prev;
      }
      return [...prev, listingId];
    });
  };

  const clearCompare = () => setCompareListings([]);

  const addReview = (targetId, authorName, rating, comment) => {
    const newRev = {
      id: `rev-${Date.now()}`,
      targetId,
      authorName,
      rating: Number(rating),
      date: new Date().toISOString().split('T')[0],
      comment,
    };
    setReviews((prev) => [newRev, ...prev]);
  };

  return (
    <DataContext.Provider
      value={{
        listings,
        listingsLoading,
        listingsError,
        myListings,
        refreshListings: loadListings,
        roommates,
        totalUsers,
        refreshRoommates: loadRoommates,
        compareListings,
        adminStats,
        reviews,
        addListing,
        updateListing,
        deleteListing,
        toggleApproveListing,
        toggleCompare,
        clearCompare,
        addReview,
        // chat
        contacts,
        messages,
        activeChatUserId,
        setActiveChatUserId,
        onlineIds,
        typingFrom,
        chatLoading,
        unreadCount,
        sendMessage,
        sendTyping,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  return useContext(DataContext);
}