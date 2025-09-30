import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

// Componente para mostrar las películas renderizadas en el servidor
// Recibe las películas como props

export default function Servidor({ data }) {
  return (
    <Card sx={{ mt: 3 }}>
      <CardContent>
        <Typography variant="h6"> En Cartelera (SSR simulado)</Typography>
        <ul>
          {data.map((peli, idx) => (
            <li key={idx}>
              {peli.titulo} ({peli.anio})
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
