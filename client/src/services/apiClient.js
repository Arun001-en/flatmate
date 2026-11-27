/**
 * API client: React frontend -> Express backend.
 * Errors are THROWN (no silent fallback to mock data), so pages can show real messages.
 */

const API_BASE_URL = 'http://localhost:5000/api';

async function fetchApi(endpoint, options = {}) {
  const token = localStorage.getItem('flatmate_token') || '';
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, { ...options, headers });
  } catch {
    throw new Error('Cannot reach the server. Is the backend running on port 5000?');
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    /* empty body */
  }

  if (!response.ok) {
    throw new Error(data?.error || data?.message || `Request failed (${response.status})`);
  }
  return data;
}

const json = (method, body) => ({ method, body: JSON.stringify(body) });

export const apiClient = {
  // Auth
  login: (email, password) => fetchApi('/auth/login', json('POST', { email, password })),
  register: (data) => fetchApi('/auth/register', json('POST', data)),
  getProfile: () => fetchApi('/auth/me'),
  updateProfile: (fields) => fetchApi('/auth/profile', json('PUT', fields)),
  getUsers: () => fetchApi('/auth/users'),
  getUserCount: () => fetchApi('/auth/count'),

  // Listings
  getListings: (query = '') => fetchApi(`/listings${query}`),
  getListing: (id) => fetchApi(`/listings/${id}`),
  getMyListings: () => fetchApi('/listings/mine'),
  createListing: (data) => fetchApi('/listings', json('POST', data)),
  updateListing: (id, data) => fetchApi(`/listings/${id}`, json('PUT', data)),
  deleteListing: (id) => fetchApi(`/listings/${id}`, { method: 'DELETE' }),
  toggleApproveListing: (id) => fetchApi(`/listings/${id}/approve`, { method: 'PATCH' }),

  // Messages
  getContacts: () => fetchApi('/messages/contacts'),
  getConversation: (receiverId) => fetchApi(`/messages/${receiverId}`),
  sendMessage: (receiverId, text, image) =>
    fetchApi('/messages', json('POST', { receiverId, text, image })),
  markRead: (senderId) => fetchApi(`/messages/${senderId}/read`, { method: 'PATCH' }),

  // AI
  getCompatibility: (userA, userB) => fetchApi('/ai/compatibility', json('POST', { userA, userB })),
  getBudgetAdvice: (budget, college) =>
    fetchApi(`/ai/budget-advice?budget=${encodeURIComponent(budget)}&college=${encodeURIComponent(college || '')}`),
  getSafetyChecklist: (gender, area) =>
    fetchApi(`/ai/safety-checklist?gender=${encodeURIComponent(gender || '')}&area=${encodeURIComponent(area || '')}`),
};