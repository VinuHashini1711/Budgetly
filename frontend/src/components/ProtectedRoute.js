import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }){
  const { user } = useAuth();
  const [isChecking, setIsChecking] = useState(true);
  
  useEffect(() => {
    // Small delay to ensure localStorage is read
    const timer = setTimeout(() => {
      setIsChecking(false);
    }, 50);
    return () => clearTimeout(timer);
  }, []);
  
  // Check both state and localStorage
  const token = localStorage.getItem('bw_token');
  const userDataRaw = localStorage.getItem('bw_user');
  
  // Still checking - show nothing to prevent flash
  if (isChecking) {
    return null;
  }
  
  // If no token in localStorage, definitely not authenticated
  if (!token || !userDataRaw) {
    return <Navigate to="/login" replace />;
  }
  
  // If token exists in localStorage, allow access
  // (user state will sync up via AuthContext useEffect)
  return children;
}
