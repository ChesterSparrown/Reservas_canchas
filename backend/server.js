const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

const authRoutes = require("./routes/authRoutes");

app.use(cors());
app.use(express.json());

// Rutas de autenticación
app.use("/api/auth", authRoutes);

// Ruta principal
app.get("/", (req, res) => {
  res.json({
    mensaje: "¡Servidor de CanchaFácil funcionando correctamente!"
  });
});

// Ruta de prueba
app.get("/api/prueba", (req, res) => {
  res.json({
    mensaje: "¡React puede conectarse con CanchaFácil!"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});