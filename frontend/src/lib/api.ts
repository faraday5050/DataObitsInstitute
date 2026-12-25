import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://192.168.202.104:8000/api',
  withCredentials: true, // <--- ADD THIS LINE
});

// Endpoints that should NEVER have a token attached
const PUBLIC_ENDPOINTS = [
  '/auth/login/',
  '/auth/register/',
  '/auth/password/reset-request/',
  '/auth/password/reset-confirm/',
  '/auth/verify-email/',
  '/public-courses/',
];

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  
  // Only attach token if NOT a public endpoint
  const isPublic = PUBLIC_ENDPOINTS.some(endpoint => config.url?.includes(endpoint));
  
  if (token && !isPublic) {
    config.headers.Authorization = `Bearer ${token}`;
  } else if (config.headers) {
    // Ensure old Authorization header is stripped
    delete config.headers.Authorization;
  }
  
  return config;
});

export default api;
