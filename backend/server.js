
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


app.use(cors());
app.use(express.json());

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

// Rutas de canchas
const canchasRoutes = require("./routes/canchas.routes");
app.use("/api/canchas", canchasRoutes);

// Puerto
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
      


