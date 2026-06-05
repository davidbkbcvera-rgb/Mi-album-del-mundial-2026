import React from "react";

export default function FiguritaCard({ item, onToggle, onToggleFav }) {
  return (
    <div className="col-sm-6 col-md-4 mb-3">
      <div className="card h-100 shadow-sm bg-dark text-white">
        <img
          src={item.imagen}
          className="card-img-top"
          alt={item.nombre}
          style={{ height: 180, objectFit: "cover" }}
        />
        <div className="card-body d-flex flex-column text-white">
          <h5 className="card-title d-flex justify-content-between align-items-center text-white">
            <span>{item.nombre}</span>
            <i
              className={item.favorito ? "fa-solid fa-star text-warning" : "fa-regular fa-star text-white"}
              style={{ cursor: "pointer" }}
              onClick={() => onToggleFav(item.id)}
              title={item.favorito ? "Quitar favorito" : "Marcar favorito"}
            ></i>
          </h5>
          <p className="mb-1 text-white"><strong>Selección:</strong> {item.seleccion}</p>
          <p className="mb-2 text-white"><strong>Nº</strong> {item.numero}</p>

          <div className="mt-auto d-flex justify-content-between align-items-center">
            <span className={item.obtenido ? "badge bg-success" : "badge bg-secondary"}>
              {item.obtenido ? "Obtenida" : "Faltante"}
            </span>
            <div>
              <button className="btn btn-sm btn-outline-light me-2" onClick={() => onToggle(item.id)}>
                {item.obtenido ? "Marcar faltante" : "Marcar obtenida"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
