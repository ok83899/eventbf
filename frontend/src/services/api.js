import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  if (config.data instanceof FormData) {
    config.headers = config.headers || {};
    delete config.headers['Content-Type'];
  }
  // Do not attach Authorization header for register/login endpoints
  const url = config.url || '';
  if (url.endsWith('/auth/register/') || url.endsWith('/auth/login/')) {
    return config;
  }

  let token = localStorage.getItem('access_token');
  if (token && token !== 'undefined' && token !== 'null') {
    token = token.trim();
    if (token.toLowerCase().startsWith('bearer ')) {
      token = token.slice(7).trim();
    }
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export const register = (data) => api.post('/auth/register/', data);

export const login = (email, password) => api.post('/auth/login/', { email, password });

export const getProfile = () => api.get('/auth/me/');

export const updateProfile = (data) => api.put('/auth/me/', data);

export const getEvenements = () => api.get('/events/');

export const getEvenement = (id) => api.get(`/events/${id}/`);

export const createEvenement = (data) => api.post('/events/', data);

export const updateEvenement = (id, data) => api.put(`/events/${id}/`, data);

export const createTicket = (data) => api.post('/tickets/', data);

export const getTickets = () => api.get('/tickets/');

export const getInscriptions = () => api.get('/inscriptions/');

export default api;

