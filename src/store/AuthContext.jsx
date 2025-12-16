import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../api/authApi'; 

export const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  // 1. INSTANT CHECK: Read LocalStorage immediately when app starts
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem('user');
      const token = localStorage.getItem('token');
      // If data exists, load it immediately. If not, user is null.
      return (storedUser && token) ? JSON.parse(storedUser) : null;
    } catch (error) {
      return null;
    }
  });

  // 2. No loading state needed anymore because we checked instantly above
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleLogin = async (credentials) => {
    try {
      const data = await login(credentials);
      
      localStorage.setItem('token', data.token); 
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);

      return data.user; 
    } catch (error) {
      console.error("Login failed", error);
      throw error; 
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login: handleLogin, logout: handleLogout }}>
      {children}
    </AuthContext.Provider>
  );
};