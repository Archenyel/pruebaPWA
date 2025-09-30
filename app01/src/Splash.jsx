import React from "react";
import { Container, Typography, CircularProgress, Card, CardMedia, CardContent } from "@mui/material";
import Cilantro from "./assets/cilantro.jpg";

export default function Splash() {
  return (
    <Container style={{ textAlign: "center", marginTop: "100px" }}>
      <Typography variant="h3" gutterBottom>
        Bienvenido a mi PWA
      </Typography>
      <Card sx={{ maxWidth: 500, margin: "auto"}}>
        <CardMedia
          component="img"
          image={Cilantro}
          alt="Cargando..."
        />
        <CardContent>
          <Typography variant="h6">Cargando la aplicacion, por favor espera...</Typography>
        </CardContent>
      </Card>
      <CircularProgress color="primary" />
    </Container>
  );
}
