/**
 * API Client Service connecting React frontend to Node.js Express Backend
 */

const API_BASE_URL = 'http://localhost:5000/api';

async function fetchApi(endpoint, options = {}) {
  const token = localStorage.getItem('flatmate_jwt_token') || '';
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers
    });
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.warn(`Backend API fallback for ${endpoint}:`, error.message);
    return null;
  }
}

export const apiClient = {
  // Auth API
  login: (email, password, role) => fetchApi('/auth/login', { method: 'POST', body: JSON.stringify({ email, password, role }) }),
  register: (data) => fetchApi('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  getProfile: () => fetchApi('/auth/me'),

  // Listings API
  getListings: (query = '') => fetchApi(`/listings${query}`),
  createListing: (data) => fetchApi('/listings', { method: 'POST', body: JSON.stringify(data) }),
  deleteListing: (id) => fetchApi(`/listings/${id}`, { method: 'DELETE' }),

  // Messages API
  getConversation: (receiverId) => fetchApi(`/messages/${receiverId}`),
  sendMessage: (receiverId, text, image) => fetchApi('/messages', { method: 'POST', body: JSON.stringify({ receiverId, text, image }) }),

  // AI API
  getCompatibility: (userA, userB) => fetchApi('/ai/compatibility', { method: 'POST', body: JSON.stringify({ userA, userB }) }),
  getBudgetAdvice: (budget, college) => fetchApi(`/ai/budget-advice?budget=${budget}&college=${college}`)
};
