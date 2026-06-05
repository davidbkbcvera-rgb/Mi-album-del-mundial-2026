import React, { useEffect, useState } from "react";
import figuritasData from "../data/figuritas.jsx";
import FiguritaCard from "../componentes/FiguritaCard";
import argentinaFlag from "../banderas/argentina.png";
import brasilFlag from "../banderas/brasil.png";
import franciaFlag from "../banderas/francia.png";
import eeuuFlag from "../banderas/eeuu.png";
import espanaFlag from "../banderas/españa.png";
import croaciaFlag from "../banderas/croacia.png";
import alemaniaFlag from "../banderas/alemania.png";
import inglaterraFlag from "../banderas/inglaterra.png";
import japonFlag from "../banderas/japon.png";
import mexicoFlag from "../banderas/mexico.png";
import portugalFlag from "../banderas/portugal.png";
import uruguayFlag from "../banderas/uruguay.png";
import canadaFlag from "../banderas/canada.png";
import colombiaFlag from "../banderas/colombia.png";
import arabiaFlag from "../banderas/arabias.png";
import belgicaFlag from "../banderas/belgica.png";
import catarFlag from "../banderas/catar.png";
import coreaFlag from "../banderas/repuliccorea.png";
import argeliaFlag from "../banderas/argelia.png";
import australiaFlag from "../banderas/australia.png";
import austriaFlag from "../banderas/austria.png";
import bosniaFlag from "../banderas/bosnia.png";
import chequiaFlag from "../banderas/chequia.png";
import costamarfilFlag from "../banderas/costamarfil.png";
import curazaoFlag from "../banderas/curazao.png";
import ecuadorFlag from "../banderas/ecuador.png";
import egiptoFlag from "../banderas/egipto.png";
import escociaFlag from "../banderas/escocia.png";
import ghanaFlag from "../banderas/ghana.png";
import haitiFlag from "../banderas/haiti.png";
import irakFlag from "../banderas/irak.png";
import caboverdeFlag from "../banderas/islacaboverde.png";
import jordaniaFlag from "../banderas/jordania.png";
import marruecosFlag from "../banderas/marruecos.png";
import nuevazelandaFlag from "../banderas/nuevazelanda.png";
import paisesbajosFlag from "../banderas/paisesbajos.png";
import panamaFlag from "../banderas/panama.png";
import paraguayFlag from "../banderas/paraguay.png";
import rdcongoFlag from "../banderas/rdcongo.png";
import rliranFlag from "../banderas/rliran.png";
import senegalFlag from "../banderas/senegal.png";
import sudafricaFlag from "../banderas/sudafrica.png";
import sueciaFlag from "../banderas/suecia.png";
import suizaFlag from "../banderas/suiza.png";
import tunezFlag from "../banderas/tunez.png";
import turquiaFlag from "../banderas/turquia.png";
import uzbekistanFlag from "../banderas/uzbequistan.png";
import defaultFlag from "../banderas/imagen1.jpg";

const flagMap = {
    argentina: argentinaFlag,
    brasil: brasilFlag,
    brasilia: brasilFlag,
    francia: franciaFlag,
    eeuu: eeuuFlag,
    estadosunidos: eeuuFlag,
    españa: espanaFlag,
    espana: espanaFlag,
    croacia: croaciaFlag,
    alemania: alemaniaFlag,
    inglaterra: inglaterraFlag,
    japon: japonFlag,
    méxico: mexicoFlag,
    mexico: mexicoFlag,
    portugal: portugalFlag,
    uruguay: uruguayFlag,
    canada: canadaFlag,
    colombia: colombiaFlag,
    arabia: arabiaFlag,
    belgica: belgicaFlag,
    catar: catarFlag,
    qatar: catarFlag,
    republicacoreana: coreaFlag,
    corea: coreaFlag,
    coreadelsur: coreaFlag,
    argelia: argeliaFlag,
    australia: australiaFlag,
    austria: austriaFlag,
    bosnia: bosniaFlag,
    chequia: chequiaFlag,
    costamarfil: costamarfilFlag,
    costademarfil: costamarfilFlag,
    curazao: curazaoFlag,
    ecuador: ecuadorFlag,
    egipto: egiptoFlag,
    escocia: escociaFlag,
    ghana: ghanaFlag,
    haiti: haitiFlag,
    irak: irakFlag,
    caboverde: caboverdeFlag,
    islacaboverde: caboverdeFlag,
    jordania: jordaniaFlag,
    marruecos: marruecosFlag,
    nuevazelanda: nuevazelandaFlag,
    paisesbajos: paisesbajosFlag,
    panama: panamaFlag,
    paraguay: paraguayFlag,
    rdcongo: rdcongoFlag,
    riodelcongo: rdcongoFlag,
    iran: rliranFlag,
    irán: rliranFlag,
    senegal: senegalFlag,
    sudafrica: sudafricaFlag,
    suecia: sueciaFlag,
    suiza: suizaFlag,
    tunez: tunezFlag,
    turquia: turquiaFlag,
    uzbekistan: uzbekistanFlag
};

const normalizeKey = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "");

const getFlagByCountry = (country) => {
  const key = normalizeKey(country);
  return flagMap[key] || defaultFlag;
};

export default function MiColeccion() {
  const [loading, setLoading] = useState(true);
  const [figuritas, setFiguritas] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {

    const t = setTimeout(() => {
      setFiguritas(figuritasData);
      setLoading(false);
    }, 600);
    return () => clearTimeout(t);
  }, []);

  const toggleObtenida = (id) => {
    setFiguritas((prev) => prev.map((p) => (p.id === id ? { ...p, obtenido: !p.obtenido } : p)));
  };

  const toggleFav = (id) => {
    setFiguritas((prev) => prev.map((p) => (p.id === id ? { ...p, favorito: !p.favorito } : p)));
  };

  const addFigurita = (e) => {
    e.preventDefault();
    const form = e.target;
    const nombre = form.nombre.value.trim();
    const seleccion = form.seleccion.value.trim();
    const numero = parseInt(form.numero.value, 10) || 0;
    const imagenInput = form.imagen.value.trim();
    const imagen = imagenInput || getFlagByCountry(seleccion);
    if (!nombre || !seleccion) return;
    const newItem = {
      id: Date.now(),
      nombre,
      seleccion,
      numero,
      imagen,
      obtenido: true,
      favorito: false,
    };
    setFiguritas((p) => [newItem, ...p]);
    form.reset();
  };

  const filtered = figuritas.filter((f) => {
    const q = query.toLowerCase();
    return (
      f.nombre.toLowerCase().includes(q) || f.seleccion.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Mi Colección</h2>
        <div style={{width: 320}}>
          <input className="form-control" placeholder="Buscar por nombre o selección" value={query} onChange={(e)=>setQuery(e.target.value)} />
        </div>
      </div>

      <div className="card p-3 mb-3">
        <h5>Añadir figurita</h5>
        <form onSubmit={addFigurita} className="row gy-2">
          <div className="col-sm-4"><input name="nombre" className="form-control" placeholder="Nombre"/></div>
          <div className="col-sm-3"><input name="seleccion" className="form-control" placeholder="Selección"/></div>
          <div className="col-sm-2"><input name="numero" className="form-control" placeholder="Nº"/></div>
          <div className="col-sm-3"><input name="imagen" className="form-control" placeholder="URL imagen (opcional)"/></div>
          <div className="col-12 text-end"><button className="btn btn-success">Agregar</button></div>
        </form>
      </div>

      {loading ? (
        <div className="text-center py-5">Cargando figuritas...</div>
      ) : (
        <div className="row">
          {filtered.length === 0 ? (
            <div className="col-12">No hay figuritas que coincidan.</div>
          ) : (
            filtered.map((f) => (
              <FiguritaCard key={f.id} item={f} onToggle={toggleObtenida} onToggleFav={toggleFav} />
            ))
          )}
        </div>
      )}
    </div>
  );
}
