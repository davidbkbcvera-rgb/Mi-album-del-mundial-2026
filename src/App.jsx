import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { Header } from "./componentes/Header";
import { Footer } from "./componentes/Footer";
import Inicio from "./pages/Inicio";
import MiColeccion from "./pages/MiColeccion";
import Equipos from "./pages/Equipos";
import Contactos from "./componentes/Contactos";

export default function App() {
  return (
    <Router>
      <div className="App">
        <Header />

        <main className="container my-4">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/coleccion" element={<MiColeccion />} />
            <Route path="/equipos" element={<Equipos />} />
            <Route path="/contactos" element={<Contactos />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}