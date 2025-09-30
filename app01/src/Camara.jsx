import React, { useRef, useState } from 'react';

// Componente para acceder a la cámara del usuario
export default function Camara() {
  const videoRef = useRef(null);
  const [error, setError] = useState(null);
  const [active, setActive] = useState(false);

// Función para iniciar la cámara
  const startCamera = async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setActive(true);
      }
    } catch (err) {
      setError('No se pudo acceder a la cámara: ' + err.message);
    }
  };

  // Función para detener la cámara
  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setActive(false);
    }
  };

  // Renderizado del componente
  return (
    <div style={{textAlign: 'center', margin: '32px 0'}}>
      <h2>Acceso a la cámara</h2>
      <div>
        {!active ? (
          <button onClick={startCamera} style={{padding: '10px 20px', fontSize: '1rem'}}>Activar cámara</button>
        ) : (
          <button onClick={stopCamera} style={{padding: '10px 20px', fontSize: '1rem'}}>Detener cámara</button>
        )}
      </div>
      <div style={{marginTop: 20}}>
        <video ref={videoRef} autoPlay playsInline width={320} height={240} style={{borderRadius: 10, boxShadow: '0 2px 12px #1976d233'}} />
      </div>
      {error && <p style={{color: 'red'}}>{error}</p>}
    </div>
  );
}
