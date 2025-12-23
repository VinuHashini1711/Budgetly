import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from '../api/axios';

const API_BASE_URL = '/api/auth';
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('bw_user');
      if (!raw || raw === 'undefined' || raw === 'null') return null;
      return JSON.parse(raw);
    } catch (err) {
      console.warn('Corrupted bw_user data detected. Clearing...', err);
      localStorage.removeItem('bw_user');
      localStorage.removeItem('bw_token');
      return null;
    }
  });

  useEffect(() => {
    const token = localStorage.getItem('bw_token');
    const raw = localStorage.getItem('bw_user');
    
    if (token && raw && raw !== 'undefined' && raw !== 'null' && !user) {
      try {
        setUser(JSON.parse(raw));
      } catch (err) {
        localStorage.removeItem('bw_user');
        localStorage.removeItem('bw_token');
      }
    }
  }, []);

  // --- LOGIN ---
  const login = async (emailOrUsername, password) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/login`, {
        emailOrUsername, // ✅ Must match backend DTO field
        password,
      });

      const { token, username, email, message } = res.data;

      if (token && username && email) {
        const loggedUser = {
          username,
          email,
          message,
          joinDate: new Date().toLocaleString('default', { month: 'short', year: 'numeric' }),
        };
        
        // Save to localStorage first
        localStorage.setItem('bw_token', token);
        localStorage.setItem('bw_user', JSON.stringify(loggedUser));
        
        // Then update state - this will trigger re-renders
        setUser(loggedUser);
        
        // Return immediately with user data - don't wait for state update
        return { success: true, token, user: loggedUser };
      }

      return { success: false, error: 'Invalid response from server' };
    } catch (err) {
      console.error('Login failed:', err.response?.data || err.message);
      return {
        success: false,
        error: err.response?.data?.message || 'Login failed',
      };
    }
  };

  // --- REGISTER ---
  const register = async (payload) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/register`, {
        username: payload.username,
        email: payload.email,
        password: payload.password,
        confirmPassword: payload.confirmPassword,
        captchaValue: payload.captchaValue,
      });

      const { token, username, email, message } = res.data;

      if (token && username && email) {
        const newUser = { username, email };
        
        // Save to localStorage first
        localStorage.setItem('bw_token', token);
        localStorage.setItem('bw_user', JSON.stringify(newUser));
        
        // Then update state
        setUser(newUser);
        
        // Return immediately with user data
        return { success: true, data: res.data, user: newUser };
      }

      return { success: false, error: 'Invalid response from server' };
    } catch (err) {
      console.error('Registration failed:', err);
      const errorMsg = err.response?.data?.message || 
                       (typeof err.response?.data === 'string' ? err.response?.data : null) ||
                       err.message || 
                       'Registration failed';
      return {
        success: false,
        error: errorMsg,
      };
    }
  };

  // --- LOGOUT ---
  const logout = async () => {
    try {
      const token = localStorage.getItem('bw_token');
      if (token) {
        await axios.post(`${API_BASE_URL}/logout`, {}, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
    } catch (err) {
      console.warn('Logout API failed:', err.message);
    } finally {
      localStorage.removeItem('bw_token');
      localStorage.removeItem('bw_user');
      sessionStorage.removeItem('welcomed'); // Clear welcome flag on logout
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
