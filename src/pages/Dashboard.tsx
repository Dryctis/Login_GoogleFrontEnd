// src/pages/Dashboard.jsx

import React, { useEffect, useState } from 'react';
import axios from 'axios';

// Define la interfaz para las props del componente ErrorScreen
interface ErrorScreenProps {
  error: string;
}

// Componente para manejar la pantalla de carga
const LoadingScreen = () => (
  <div className="loading-screen">
    <div className="flex flex-col items-center space-y-4">
      <svg className="loading-spinner" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <p className="loading-text">Cargando perfil...</p>
    </div>
  </div>
);

// Componente para manejar la pantalla de error
const ErrorScreen: React.FC<ErrorScreenProps> = ({ error }) => (
  <div className="error-screen">
    <div className="error-card">
      <svg className="error-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <h2 className="error-title">¡Ups! Algo salió mal.</h2>
      <p className="error-message">{error}</p>
      <a href="/" className="login-link">
        Ir a Login
      </a>
    </div>
  </div>
);

// Define una interfaz que describa la estructura de los datos del usuario
interface UserProfile {
  email: string;
  firstName: string;
  lastName: string;
}

const Dashboard = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      setError('No estás autenticado.');
      setLoading(false);
      window.location.href = '/';
      return;
    }

    axios.get<UserProfile>('http://localhost:3000/profile', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    .then(response => {
      setProfile(response.data);
      setLoading(false);
    })
    .catch(err => {
      console.error(err);
      setError('Ocurrió un error al cargar el perfil.');
      localStorage.removeItem('accessToken'); 
      window.location.href = '/'; 
      setLoading(false);
    });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    window.location.href = '/';
  };

  if (loading) {
    return <LoadingScreen />;
  }

  if (error) {
    return <ErrorScreen error={error} />;
  }
  
  if (profile) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-card">
          <h1 className="dashboard-title">Panel de Usuario</h1>
          <p className="dashboard-welcome">¡Bienvenido de nuevo!</p>
          <div className="dashboard-info-section">
            <div className="profile-item">
              <p className="profile-label">Nombre:</p>
              <p className="profile-value">{profile.firstName} {profile.lastName}</p>
            </div>
            <div className="profile-item">
              <p className="profile-label">Email:</p>
              <p className="profile-value">{profile.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="logout-button"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    );
  }

  return null;
};

export default Dashboard;
