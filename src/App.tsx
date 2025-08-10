// src/App.tsx

import React, { useEffect } from 'react';
import Login from './pages/login';
import Dashboard from './pages/dashboard';

const App = () => {
  const isAuthenticated = localStorage.getItem('accessToken');
  
  // Maneja la redirección después del login de Google
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const token = searchParams.get('token');
    
    if (token) {
      localStorage.setItem('accessToken', token);
      window.location.replace('/');
    }
  }, []);

  if (isAuthenticated) {
    return <Dashboard />;
  }

  return <Login />;
};

export default App;