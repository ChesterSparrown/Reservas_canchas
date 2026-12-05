
const express = require("express");
const router = express.Router();

const {
    crearCancha,
    obtenerCanchas,
    obtenerCanchaPorId,
    actualizarCancha,
    eliminarCancha
} = require("../controllers/canchas.controller");

// Registrar una cancha
router.post("/", crearCancha);

// Obtener todas las canchas
router.get("/", obtenerCanchas);

// Obtener una cancha por ID
router.get("/:id", obtenerCanchaPorId);

// Actualizar una cancha
router.put("/:id", actualizarCancha);

// Eliminar una cancha
router.delete("/:id", eliminarCancha);

module.exports = router;



