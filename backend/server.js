
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Ruta principal para comprobar el servidor
app.get("/", (req, res) => {
  res.json({
    mensaje: "¡Servidor de CanchaFácil funcionando correctamente!"
  });
});

// Ruta de prueba de la API
app.get("/api/prueba", (req, res) => {
  res.json({
    mensaje: "¡React puede conectarse con CanchaFácil!"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
