import { pool } from '../config/db.js';

// LISTAR TODAS LAS RESERVAS
export const obtenerReservas = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM reservas_canchas ORDER BY id DESC'
        );

        res.json(result.rows);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al listar las reservas',
            error: error.message
        });
    }
};

// BUSCAR RESERVA POR ID
export const obtenerReservaPorId = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'SELECT * FROM reservas_canchas WHERE id = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                mensaje: 'Reserva no encontrada'
            });
        }

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al buscar la reserva',
            error: error.message
        });
    }
};

// CREAR RESERVA
export const crearReserva = async (req, res) => {
    try {
        const {
            cancha,
            cliente,
            deporte,
            fecha,
            hora_inicio,
            hora_fin
        } = req.body;

        if (!cancha || !cliente || !deporte ||
            !fecha || !hora_inicio || !hora_fin) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        if (hora_fin <= hora_inicio) {
            return res.status(400).json({
                mensaje: 'La hora de fin debe ser posterior a la hora de inicio'
            });
        }

        const result = await pool.query(
            `INSERT INTO reservas_canchas
            (cancha, cliente, deporte, fecha, hora_inicio, hora_fin)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *`,
            [cancha, cliente, deporte, fecha, hora_inicio, hora_fin]
        );

        res.status(201).json({
            mensaje: 'Reserva registrada correctamente',
            reserva: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al crear la reserva',
            error: error.message
        });
    }
};

// ACTUALIZAR RESERVA
export const actualizarReserva = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            cancha,
            cliente,
            deporte,
            fecha,
            hora_inicio,
            hora_fin
        } = req.body;

        if (!cancha || !cliente || !deporte ||
            !fecha || !hora_inicio || !hora_fin) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            });
        }

        if (hora_fin <= hora_inicio) {
            return res.status(400).json({
                mensaje: 'La hora de fin debe ser posterior a la hora de inicio'
            });
        }

        const result = await pool.query(
            `UPDATE reservas_canchas
             SET cancha = $1,
                 cliente = $2,
                 deporte = $3,
                 fecha = $4,
                 hora_inicio = $5,
                 hora_fin = $6
             WHERE id = $7
             RETURNING *`,
            [cancha, cliente, deporte, fecha, hora_inicio, hora_fin, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                mensaje: 'Reserva no encontrada'
            });
        }

        res.json({
            mensaje: 'Reserva actualizada correctamente',
            reserva: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar la reserva',
            error: error.message
        });
    }
};

// CANCELAR RESERVA
export const cancelarReserva = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `UPDATE reservas_canchas
             SET estado = 'Cancelada'
             WHERE id = $1
             RETURNING *`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                mensaje: 'Reserva no encontrada'
            });
        }

        res.json({
            mensaje: 'Reserva cancelada correctamente',
            reserva: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al cancelar la reserva',
            error: error.message
        });
    }
};

// ELIMINAR RESERVA
export const eliminarReserva = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM reservas_canchas WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                mensaje: 'Reserva no encontrada'
            });
        }

        res.json({
            mensaje: 'Reserva eliminada correctamente'
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar la reserva',
            error: error.message
        });
    }
};

export const cambiarEstadoReserva = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;

    if (!['Activa', 'Cancelada'].includes(estado)) {
      return res.status(400).json({
        mensaje: 'Estado no válido'
      });
    }

    const result = await pool.query(
      `UPDATE reservas_canchas
       SET estado = $1
       WHERE id = $2
       RETURNING *`,
      [estado, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        mensaje: 'Reserva no encontrada'
      });
    }

    res.json({
      mensaje: 'Estado actualizado correctamente',
      estado: result.rows[0].estado,
      reserva: result.rows[0]
    });

  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al actualizar el estado',
      error: error.message
    });
  }
};