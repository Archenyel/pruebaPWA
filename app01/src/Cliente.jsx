import React, { useEffect, useState } from 'react';

// Componente Cliente que obtiene y muestra películas recomendadas desde una API
// usando CSR (Client-Side Rendering)
export default function Cliente() {
  const [peliculas, setPeliculas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:4000/api/recomendadas')
      .then(res => res.json())
      .then(data => {
        setPeliculas(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="recomendadas">
      <h2>Recomendadas (CSR)</h2>
      {loading ? <p>Cargando...</p> :
        <ul>{peliculas.map((p, i) => <li key={i}>{p.titulo} ({p.anio})</li>)}</ul>
      }
    </div>
  );
}
