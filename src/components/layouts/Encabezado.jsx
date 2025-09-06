// src/components/layouts/Encabezado.jsx

import React from 'react';
import dogeGif from '../../assets/images/logo.gif'; // Revisa que la ruta sea correcta

function Encabezado() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom">
      <div className="container">
        
        <a className="navbar-brand d-flex align-items-center" href="/">
          <img src={dogeGif} alt="logo" style={{ height: '50px' }} />
          <span className="ms-2 fw-bold fs-4">CryptoResumen</span>
        </a>

        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          {/* 👇 AQUÍ ESTÁN TUS CLASES DE VUELTA 👇 */}
          <ul className="navbar-nav ms-auto d-flex align-items-end">
            <li className="nav-item">
              <a className="nav-link" href="/miperfil">Mi Perfil</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/resumen">Resumen</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/salir">Salir</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Encabezado;