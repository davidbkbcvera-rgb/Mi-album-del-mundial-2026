import React from "react";
import figuritas from "../data/figuritas.jsx";

export default function Inicio() {
  const total = figuritas.length;
  const obtenidas = figuritas.filter((f) => f.obtenido).length;
  const faltantes = total - obtenidas;

  const equipos = Array.from(new Set(figuritas.map((f) => f.seleccion)));
  const equiposCompletos = equipos.filter((eq) => {
    const items = figuritas.filter((f) => f.seleccion === eq);
    return items.length > 0 && items.every((i) => i.obtenido);
  });

  return (
    <div>
      <div className="banner rounded p-4 mb-4 text-white d-flex align-items-center" style={{background: 'linear-gradient(90deg,#5a00ff,#0b8bd1)'}}>
        <div>
          <h1 className="display-5">Colección Mundial 2026</h1>
          <p className="lead">Mi Primer album digital del Mundial 2026.</p>
        </div>
        <div className="ms-auto text-end">
          <h4>Progreso general</h4>
          <div className="progress" style={{height: '18px', width: 220}}>
            <div className="progress-bar bg-success" role="progressbar" style={{width: `${(obtenidas/total)*100}%`}} aria-valuenow={(obtenidas/total)*100} aria-valuemin="0" aria-valuemax="100">{Math.round((obtenidas/total)*100)}%</div>
          </div>
        </div>
      </div>

      <div className="row g-3">
        <div className="col-md-4">
          <div className="card shadow-sm p-3 text-white">
            <h5>Resumen de la colección</h5>
            <p>Total figuritas: <strong>{total}</strong></p>
            <p>Obtenidas: <strong>{obtenidas}</strong></p>
            <p>Faltantes: <strong>{faltantes}</strong></p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-3 text-white">
            <h5>Equipos</h5>
            <p>Equipos en el álbum: <strong>{equipos.length}</strong></p>
            <p>Equipos completados: <strong>{equiposCompletos.length}</strong></p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm p-3 text-white">
            <h5>Estadísticas</h5>
            <p>Porcentaje obtenido: <strong>{Math.round((obtenidas/total)*100)}%</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
}
