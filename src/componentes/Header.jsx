import React from "react";
import { Link } from "react-router-dom";

export const Header = () => {
  return (
    <header className="mb-4">
      <nav className="navbar navbar-expand-lg navbar-dark" style={{background: 'linear-gradient(90deg,#6b0f0f,#0b8bd1)'}}>
        <div className="container-fluid">
          <Link className="navbar-brand d-flex align-items-center" to="/">
            <i className="fa-solid fa-crown me-2"></i>
            <div>
              <div style={{fontWeight:700}}>Album Mundial 2026</div>
              <small style={{fontSize:12}}>Figuritas digitales</small>
            </div>
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMain">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navMain">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" to="/">Inicio</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/coleccion">Mi Colección</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/equipos">Equipos</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contactos">Contactos</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};