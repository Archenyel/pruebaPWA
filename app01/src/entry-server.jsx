import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

// Función para renderizar la aplicación en el servidor con las películas iniciales
export function render(peliculas) {
  return renderToString(<App peliculas={peliculas} />);
}
