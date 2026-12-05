<<<<<<< HEAD

const express = require("express");
const cors = require("cors");
require("dotenv").config({
    path: require("path").join(__dirname, ".env")
}); 

const app = express();

app.use(cors());
app.use(express.json());
const express = require("express");
const cors = require("cors");

require("dotenv").config({
    path: require("path").join(__dirname, ".env")
});

=======
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

const authRoutes = require("./routes/authRoutes");
>>>>>>> origin/main

app.use(cors());
app.use(express.json());

<<<<<<< HEAD
// Ruta principal
app.get("/", (req, res) => {
    res.json({
        mensaje: "¡Servidor de CanchaFácil funcionando correctamente!"
    });
=======
// Rutas de autenticación
app.use("/api/auth", authRoutes);

// Ruta principal
app.get("/", (req, res) => {
  res.json({
    mensaje: "¡Servidor de CanchaFácil funcionando correctamente!"
  });
>>>>>>> origin/main
});

// Ruta de prueba
app.get("/api/prueba", (req, res) => {
<<<<<<< HEAD
    res.json({
        mensaje: "¡React puede conectarse con CanchaFácil!"
    });
});

// Rutas de canchas
const canchasRoutes = require("./routes/canchas.routes");
app.use("/api/canchas", canchasRoutes);

// Puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
      


=======
  res.json({
    mensaje: "¡React puede conectarse con CanchaFácil!"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
>>>>>>> origin/main
