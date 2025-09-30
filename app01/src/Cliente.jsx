import React, { useEffect, useState } from 'react';


export default function Cliente() {
  const [peliculas, setPeliculas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNotif, setShowNotif] = useState(false);

  // Cargar recomendaciones desde la API al montar el componente
  useEffect(() => {
    fetch('http://localhost:4000/api/recomendadas')
      .then(res => res.json())
      .then(data => {
        setPeliculas(data);
        setLoading(false);
        setShowNotif(true);
        setTimeout(() => setShowNotif(false), 2500);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="recomendadas">
      <h2>Recomendadas (CSR)</h2>
      {loading ? <p>Cargando...</p> :
        <ul>{peliculas.map((p, i) => <li key={i}>{p.titulo} ({p.anio})</li>)}</ul>
      }
      {/* Notificación de carga de CSR */}
      {showNotif && (
        <div style={{
          position: 'fixed',
          bottom: 30,
          right: 30,
          background: '#1976d2',
          color: '#fff',
          padding: '14px 28px',
          borderRadius: 10,
          boxShadow: '0 2px 12px #1976d288',
          fontSize: '1.08rem',
          zIndex: 1000,
          transition: 'opacity 0.3s'
        }}>
          ¡Recomendaciones cargadas!
        </div>
      )}
    </div>
  );
}
