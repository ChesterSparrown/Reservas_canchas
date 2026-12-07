import express from 'express';

import {
    obtenerReservas,
    obtenerReservaPorId,
    crearReserva,
    actualizarReserva,
    cancelarReserva,
    eliminarReserva
} from '../controllers/reservas.controller.js';

const router = express.Router();

// LISTAR RESERVAS
router.get('/', obtenerReservas);

// BUSCAR RESERVA
router.get('/:id', obtenerReservaPorId);

// CREAR RESERVA
router.post('/', crearReserva);

// ACTUALIZAR RESERVA
router.put('/:id', actualizarReserva);

//CANCELAR RESERVA
router.patch('/:id/cancelar', cancelarReserva);

//ELIMINAR RESERVA
router.delete('/:id', eliminarReserva);

export default router;