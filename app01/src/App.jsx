import React, { useState, useEffect } from "react";
import Splash from "./splash.jsx";
import Home from "./Home.jsx";

//componente de splash se renderiza 3 segundos y luego Home para simular la carga
export default function App({ peliculas = [] }) {
  const isClient = typeof window !== 'undefined';
  const [loading, setLoading] = useState(false);

  // Simular carga solo en el cliente
  useEffect(() => {
    if (isClient) {
      setLoading(true);
      const timer = setTimeout(() => setLoading(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isClient]);

  // Renderizar Splash o Home según el estado de carga
  if (loading) return <Splash />;
  return <Home peliculas={peliculas} />;
}
