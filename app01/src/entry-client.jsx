import React from 'react';
import './style.css';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// Obtener las películas iniciales inyectadas por el servidor 
// desde la variable global __PELIS__
// Si no existe, usar un array vacío
const peliculas = window.__PELIS__ || [];
const root = createRoot(document.getElementById('root'));
root.render(<App peliculas={peliculas} />);

// Registrar el service worker de la PWA
if ('serviceWorker' in navigator) {
	window.addEventListener('load', () => {
		navigator.serviceWorker.register('/sw.js');
	});
}
