
import { pool } from '../config/db.js';

// LISTAR TODAS LAS CANCHAS
export const obtenerCanchas = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM canchas ORDER BY id DESC'
        );

        res.json(result.rows);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al listar las canchas',
            error: error.message
        });
    }
};

// BUSCAR CANCHA POR ID
export const obtenerCanchaPorId = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'SELECT * FROM canchas WHERE id = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                mensaje: 'Cancha no encontrada'
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al buscar la cancha',
            error: error.message
        });
    }
};

// CREAR CANCHA
export const crearCancha = async (req, res) => {
    try {
        const { nombre, tipo, estado } = req.body;

        if (!nombre || !tipo) {
            return res.status(400).json({
                mensaje: 'El nombre y el tipo son obligatorios'
            });
        }

        const result = await pool.query(
            `INSERT INTO canchas (nombre, tipo, estado)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [nombre, tipo, estado || 'Disponible']
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al crear la cancha',
            error: error.message
        });
    }
};

// ACTUALIZAR CANCHA
export const actualizarCancha = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, tipo, estado } = req.body;

        if (!nombre || !tipo || !estado) {
            return res.status(400).json({
                mensaje: 'El nombre, tipo y estado son obligatorios'
            });
        }

        const result = await pool.query(
            `UPDATE canchas
             SET nombre = $1,
                 tipo = $2,
                 estado = $3
             WHERE id = $4
             RETURNING *`,
            [nombre, tipo, estado, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                mensaje: 'Cancha no encontrada'
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar la cancha',
            error: error.message
        });
    }
};

// ELIMINAR CANCHA
export const eliminarCancha = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM canchas WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                mensaje: 'Cancha no encontrada'
            });
        }

        res.json({
            mensaje: 'Cancha eliminada correctamente',
            cancha: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar la cancha',
            error: error.message
        });
    }
};
