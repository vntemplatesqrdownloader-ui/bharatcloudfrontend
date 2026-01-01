import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (email, password) => 
    api.post('/auth/register', { email, password }),
  
  login: (email, password) => 
    api.post('/auth/login', { email, password }),
  
  getMe: () => 
    api.get('/auth/me'),
  
  upgradeSubscription: (subscription) => 
    api.put('/auth/upgrade', { subscription })
};

// API Keys APIs
export const apiKeysAPI = {
  getAll: (category) => 
    api.get('/keys', { params: { category } }),
  
  getById: (id) => 
    api.get(`/keys/${id}`),
  
  copy: (id) => 
    api.post(`/keys/${id}/copy`),
  
  trackView: (id) => 
    api.post(`/keys/${id}/view`)
};

// Admin APIs
export const adminAPI = {
  createKey: (data) => 
    api.post('/admin/keys', data),
  
  updateKey: (id, data) => 
    api.put(`/admin/keys/${id}`, data),
  
  deleteKey: (id) => 
    api.delete(`/admin/keys/${id}`),
  
  getAllUsers: () => 
    api.get('/admin/users'),
  
  getStats: () => 
    api.get('/admin/stats')
};

export default api;