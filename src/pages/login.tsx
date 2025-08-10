import React from 'react';

const Login = () => {
  const handleGoogleLogin = () => {
    // La lógica para redirigir al inicio de sesión con Google
    window.location.href = 'http://localhost:3000/auth/google';
  };

  return (
    <div className="login-wrapper">
      {/* Nuevo div para la animación de estrellas */}
      <div className="star-background"></div>
      <div className="background-container">
        {/* Capas para el fondo con figuras abstractas */}
        <div className="dunes-layer-1"></div>
        <div className="dunes-layer-2"></div>
        <div className="dunes-layer-3"></div>
      </div>
      <div className="login-card">
        <h2 className="card-title">Bienvenido a MedicApp</h2>
        {/* Botón de Google que llama a la función de inicio de sesión */}
        <button 
          onClick={handleGoogleLogin} 
          className="google-login-button"
          title="Iniciar sesión con Google"
        >
          Iniciar Sesión con Google
        </button>
      </div>
    </div>
  );
};

export default Login;
