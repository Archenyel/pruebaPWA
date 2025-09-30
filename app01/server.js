import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import fs from 'fs/promises';

// Obtener __dirname en ES Modules context 
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Función principal para iniciar el servidor 
async function start() {
  const app = express();

  // Crear Vite en modo middleware para SSR
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'custom', // importante para SSR
  });

  app.use(vite.middlewares);

  // Datos iniciales de películas y recomendaciones
  const cartelera = [
    { titulo: "Dune: Parte 2", anio: 2024, img: "/dune.jpg" },
    { titulo: "Alien Rromulus", anio: 2024, img: "/alien.jpg" },
    { titulo: "Monke", anio: 2024, img: "/apes.jpg" },
    { titulo: "Cilantro", anio: 2024, img: "/192.jpg" }
  ];
// Datos de películas recomendadas para la API
  const recomendadas = [
    { titulo: "Blade Runner 2049", anio: 2017 },
    { titulo: "Arrival", anio: 2016 },
    { titulo: "Interstellar", anio: 2014 },
    { titulo: "El Señor de los Anillos", anio: 2001 }
  ];

  // SSR + CSR
  app.get('/', async (req, res) => {
    try {
      // Leer el template de Vite usando fs/promises
      let template = await fs.readFile(path.resolve(__dirname, 'index.html'), 'utf-8');
      template = await vite.transformIndexHtml('/', template);
      // cargar módulo React SSR usando Vite
      const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');
      const html = render(cartelera);
      // Inyectar el HTML SSR y los datos iniciales
      template = template
        .replace('<div id="root"></div>', `<div id="root">${html}</div>\n<script>window.__PELIS__ = ${JSON.stringify(cartelera)};</script>`);
      res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      // En caso de error se usa el manejador de errores de Vite
    } catch (e) {
      vite.ssrFixStacktrace(e);
      console.error(e);
      res.status(500).end(e.message);
    }
  });

  // API CSR
  app.get('/api/recomendadas', (req, res) => {
    setTimeout(() => res.json(recomendadas), 2000);
  });

  app.listen(4000, () => console.log('✅ Servidor en http://localhost:4000'));
}

start();
