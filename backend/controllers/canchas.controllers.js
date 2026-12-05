const supabase = require("../config/supabase");

// CREAR CANCHA
const crearCancha = async (req, res) => {
    try {
        const { nombre, ubicacion, precio, estado, descripcion } = req.body;

        const { data, error } = await supabase
            .from("canchas")
            .insert([{ nombre, ubicacion, precio, estado, descripcion }])
            .select()
            .single();

        if (error) throw error;

        res.status(201).json({
            mensaje: "Cancha creada correctamente",
            cancha: data
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// LISTAR CANCHAS
const obtenerCanchas = async (req, res) => {
    try {
        const { data, error } = await supabase
            .from("canchas")
            .select("*");

        if (error) throw error;

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// BUSCAR CANCHA POR ID
const obtenerCanchaPorId = async (req, res) => {
    try {
        const { id } = req.params;

        const { data, error } = await supabase
            .from("canchas")
            .select("*")
            .eq("id", id)
            .maybeSingle();

        if (error) throw error;

        if (!data) {
            return res.status(404).json({
                mensaje: "Cancha no encontrada"
            });
        }

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ACTUALIZAR CANCHA
const actualizarCancha = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, ubicacion, precio, estado, descripcion } = req.body;

        const { data, error } = await supabase
            .from("canchas")
            .update({ nombre, ubicacion, precio, estado, descripcion })
            .eq("id", id)
            .select()
            .maybeSingle();

        if (error) throw error;

        if (!data) {
            return res.status(404).json({
                mensaje: "Cancha no encontrada"
            });
        }

        res.status(200).json({
            mensaje: "Cancha actualizada correctamente",
            cancha: data
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// ELIMINAR CANCHA
const eliminarCancha = async (req, res) => {
    try {
        const { id } = req.params;

        const { data, error } = await supabase
            .from("canchas")
            .delete()
            .eq("id", id)
            .select()
            .maybeSingle();

        if (error) throw error;

        if (!data) {
            return res.status(404).json({
                mensaje: "Cancha no encontrada"
            });
        }

        res.status(200).json({
            mensaje: "Cancha eliminada correctamente",
            cancha: data
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// EXPORTAR FUNCIONES
module.exports = {
    crearCancha,
    obtenerCanchas,
    obtenerCanchaPorId,
    actualizarCancha,
    eliminarCancha
};


