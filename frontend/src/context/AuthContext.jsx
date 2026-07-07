import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [dev, setDev] = useState(() => {
    const stored = localStorage.getItem('devhub_dev');
    return stored ? JSON.parse(stored) : null;
  });

  function login(devData, token) {
    localStorage.setItem('devhub_token', token);
    localStorage.setItem('devhub_dev', JSON.stringify(devData));
    setDev(devData);
  }

  function logout() {
    localStorage.removeItem('devhub_token');
    localStorage.removeItem('devhub_dev');
    setDev(null);
  }

  return (
    <AuthContext.Provider value={{ dev, login, logout, isAuthenticated: !!dev }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth precisa ser usado dentro de um AuthProvider');
  }
  return context;
}