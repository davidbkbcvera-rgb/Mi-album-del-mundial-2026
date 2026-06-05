import React from "react";
import { Link } from "react-router-dom";
import "./Contacto.css";

export default function Contactos() {
  return (
    <div className="contacto-page">
      <div className="contacto-banner">
        <div>
          <h1>Contacto</h1>
          <p>Déjanos tu mensaje y te responderemos pronto. ¡Vamos por el gol!</p>
        </div>
        <div className="contacto-icono">
          <i className="fa-solid fa-futbol"></i>
        </div>
      </div>

      <div className="contacto-card">
        <div className="contacto-info">
          <h2>¿Tienes una duda?</h2>
          <p>Escribe tu nombre, selección y mensaje para que podamos ayudarte con tu colección.</p>
          <div className="contacto-badges">
            <span>Fútbol</span>
            <span>Mundial 2026</span>
            <span>Figuritas</span>
          </div>
        </div>

        <form className="contacto-form">
          <div className="campo-form">
            <label>Nombre</label>
            <input type="text" placeholder="Tu nombre" />
          </div>
          <div className="campo-form">
            <label>Correo</label>
            <input type="email" placeholder="tu@correo.com" />
          </div>
          <div className="campo-form">
            <label>Selección</label>
            <input type="text" placeholder="Argentina, Brasil, España..." />
          </div>
          <div className="campo-form">
            <label>Mensaje</label>
            <textarea rows="5" placeholder="Escribe tu mensaje"></textarea>
          </div>
          <button type="submit" className="btn-contacto">
            Enviar mensaje <i className="fa-solid fa-paper-plane"></i>
          </button>
        </form>
      </div>

      <div className="contacto-footer">
        <Link to="/">Volver a Inicio</Link>
      </div>
    </div>
  );
}