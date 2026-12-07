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
            return res.status(404).json({ mensaje: 'Cancha no encontrada' });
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
        const { nombre, deporte, tipo, hora_inicio, hora_fin, estado } = req.body;
        const tipoFinal = deporte || tipo;
        const inicioFinal = hora_inicio || '08:00';
        const finFinal = hora_fin || '22:00';
        const estadoFinal = estado || 'Disponible';
        const imagenUrl = req.file ? `/uploads/${req.file.filename}` : null;

        if (!nombre || !tipoFinal) {
            return res.status(400).json({
                mensaje: 'El nombre y el tipo de deporte son obligatorios'
            });
        }

        const result = await pool.query(
            `INSERT INTO canchas (nombre, tipo, estado, hora_inicio, hora_fin, imagen_url)
             VALUES ($1, $2, $3, $4, $5, $6)
             RETURNING *`,
            [nombre, tipoFinal, estadoFinal, inicioFinal, finFinal, imagenUrl]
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
        const { nombre, deporte, tipo, hora_inicio, hora_fin, estado } = req.body;
        const tipoFinal = deporte || tipo;
        const inicioFinal = hora_inicio || '08:00';
        const finFinal = hora_fin || '22:00';
        const estadoFinal = estado || 'Disponible';
        const imagenUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

        if (!nombre || !tipoFinal) {
            return res.status(400).json({
                mensaje: 'El nombre y el tipo de deporte son obligatorios'
            });
        }

        const query = imagenUrl
            ? `UPDATE canchas
               SET nombre = $1, tipo = $2, estado = $3, hora_inicio = $4, hora_fin = $5, imagen_url = $6
               WHERE id = $7
               RETURNING *`
            : `UPDATE canchas
               SET nombre = $1, tipo = $2, estado = $3, hora_inicio = $4, hora_fin = $5
               WHERE id = $6
               RETURNING *`;

        const params = imagenUrl
            ? [nombre, tipoFinal, estadoFinal, inicioFinal, finFinal, imagenUrl, id]
            : [nombre, tipoFinal, estadoFinal, inicioFinal, finFinal, id];

        const result = await pool.query(query, params);

        if (result.rows.length === 0) {
            return res.status(404).json({ mensaje: 'Cancha no encontrada' });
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
            return res.status(404).json({ mensaje: 'Cancha no encontrada' });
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