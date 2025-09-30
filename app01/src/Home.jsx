import React, { useEffect, useState } from "react";
import Cliente from "./Cliente.jsx";
import Camara from "./Camara.jsx";

// Componente Home que recibe las películas iniciales como props
// y las muestra en una cuadrícula
// También incluye el componente Camara y Cliente
export default function Home({ peliculas: iniciales = [] }) {
  const [cartelera] = useState(iniciales);

  return (
    <div className="container-main">
      <h1>Cartelera (SSR)</h1>
      <div className="grid">
        {cartelera.map((p, i) => (
          <div key={i} className="card">
            <img src={p.img} alt={p.titulo} />
            <h3>{p.titulo}</h3>
            <p>({p.anio})</p>
          </div>
        ))}
      </div>
      <Cliente /> {/* CSR: recomendaciones */}
      <Camara />
    </div>
  );
}
