import axios from 'axios';

// Axios instance with JWT interceptor
// Note: baseURL points to the backend server
const instance = axios.create({
  baseURL: 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' }
});

// Add JWT token to all requests
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('bw_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Log responses and handle authentication errors
instance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle authentication errors - but DON'T auto-redirect
    // Let the application handle authentication flow
    if (error.response?.status === 401 || error.response?.status === 403) {
      const isAuthEndpoint = error.config?.url?.includes('/auth/');
      const isOnAuthPage = window.location.pathname === '/login' || 
                          window.location.pathname === '/register' ||
                          window.location.pathname === '/';
      
      // Only clear data and redirect if on a protected page with failed auth request
      // Don't redirect if already on auth page or making auth request
      if (!isOnAuthPage && !isAuthEndpoint) {
        console.warn('API request failed with authentication error:', error.config.url);
        // Don't clear tokens or redirect automatically
        // The application will handle this through ProtectedRoute
      }
    }
    
    return Promise.reject(error);
  }
);

export default instance;
