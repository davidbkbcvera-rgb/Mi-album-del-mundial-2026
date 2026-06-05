import React, { useMemo, useState } from "react";
import figuritasData from "../data/figuritas.jsx";
import argentinaFlag from "../banderas/argentina.png";
import brasilFlag from "../banderas/brasil.png";
import franciaFlag from "../banderas/francia.png";
import eeuuFlag from "../banderas/eeuu.png";
import espanaFlag from "../banderas/españa.png";
import croaciaFlag from "../banderas/croacia.png";

const flagImages = {
  Argentina: argentinaFlag,
  Brasil: brasilFlag,
  Francia: franciaFlag,
  EEUU: eeuuFlag,
  España: espanaFlag,
  Croacia: croaciaFlag,
};

export default function Equipos() {
  const [selected, setSelected] = useState(null);

  const equipos = useMemo(() => {
    const grupos = {};
    figuritasData.forEach((f) => {
      if (!grupos[f.seleccion]) grupos[f.seleccion] = [];
      grupos[f.seleccion].push(f);
    });
    return grupos;
  }, []);

  const handleSelect = (name) => {
    setSelected((current) => (current === name ? null : name));
  };

  return (
    <div>
      <h2>Equipos</h2>
      <div className="row g-3">
        {Object.entries(equipos).map(([eq, items]) => {
          const total = items.length;
          const obtenidas = items.filter((item) => item.obtenido).length;
          const pct = total === 0 ? 0 : Math.round((obtenidas / total) * 100);
          const flagImage = flagImages[eq] || (items[0] ? items[0].imagen : null);

          return (
            <div key={eq} className="col-md-6">
              <div
                className="card p-0 shadow-sm text-white overflow-hidden"
                style={{
                  minHeight: 160,
                  backgroundImage: flagImage ? `url(${flagImage})` : undefined,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              >
                <div style={{ background: "rgba(0,0,0,0.45)", padding: 16 }}>
                  <div className="d-flex align-items-center">
                    <div>
                      <h5 className="mb-1">{eq}</h5>
                      <p className="mb-1">
                        {obtenidas} obtenidas / {total} total — faltantes: {total - obtenidas}
                      </p>
                      <div className="progress" style={{ height: "14px" }}>
                        <div
                          className="progress-bar"
                          role="progressbar"
                          style={{ width: `${pct}%` }}
                          aria-valuenow={pct}
                          aria-valuemin="0"
                          aria-valuemax="100"
                        >
                          {pct}%
                        </div>
                      </div>
                    </div>
                    <div className="ms-auto">
                      <button className="btn btn-outline-light" onClick={() => handleSelect(eq)}>
                        {selected === eq ? "Ocultar" : "Ver jugadores"}
                      </button>
                    </div>
                  </div>
                </div>

                {selected === eq && (
                  <div className="bg-light text-dark p-3">
                    <h6>Jugadores</h6>
                    <div className="row">
                      {items.map((p) => (
                        <div key={p.id} className="col-sm-6 mb-2">
                          <div className="d-flex align-items-center gap-2">
                            <img
                              src={p.imagen}
                              alt={p.nombre}
                              style={{ width: 48, height: 32, objectFit: "cover" }}
                            />
                            <div>
                              <div>
                                <strong>{p.nombre}</strong>
                              </div>
                              <small>
                                #{p.numero} — {p.obtenido ? "Obtenida" : "Faltante"}
                              </small>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
