import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    // Check localStorage for existing session
    const savedAuth = localStorage.getItem('auth');
    if (savedAuth) {
      const { isAuthenticated: savedIsAuth, phoneNumber: savedPhone } = JSON.parse(savedAuth);
      setIsAuthenticated(savedIsAuth);
      setPhoneNumber(savedPhone);
    }
  }, []);

  const login = (phone) => {
    setIsAuthenticated(true);
    setPhoneNumber(phone);
    localStorage.setItem('auth', JSON.stringify({ isAuthenticated: true, phoneNumber: phone }));
  };

  const logout = () => {
    setIsAuthenticated(false);
    setPhoneNumber('');
    localStorage.removeItem('auth');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, phoneNumber, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};