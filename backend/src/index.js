
/* Configuración del servidor HTTP y conexión con el frontend */
import reservasRoutes from './routes/reservas.routes.js';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import canchasRoutes from './routes/canchas.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Carpeta para mostrar las imágenes de las canchas
app.use('/uploads', express.static('uploads'));

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API de CanchaFácil funcionando correctamente.'
    });
});

// Rutas de las canchas
app.use('/api/canchas', canchasRoutes);
app.use('/api/reservas', reservasRoutes);

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
