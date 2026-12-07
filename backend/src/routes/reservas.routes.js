import {obtenerReservas,obtenerReservaPorId,crearReserva,actualizarReserva,cancelarReserva,eliminarReserva} from '../controllers/reservas.controller.js';
import { cambiarEstadoReserva } from '../controllers/reservas.controller.js';
import express from 'express';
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

//REACTIVAR RESERVAS
router.patch('/:id', cambiarEstadoReserva);

export default router;