
import { Router } from 'express';
import multer from 'multer';
import path from 'path';

import {
    obtenerCanchas,
    obtenerCanchaPorId,
    crearCancha,
    actualizarCancha,
    eliminarCancha
} from '../controllers/canchas.controller.js';

// 1. Configurar multer para subir imágenes
const storage = multer.diskStorage({
    destination: 'uploads/',
    filename: (req, file, cb) =>
        cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({
    storage,
    limits: { fileSize: 3 * 1024 * 1024 }
});

// 2. Crear el router
const router = Router();

// 3. Rutas de las canchas
router.get('/', obtenerCanchas);
router.get('/:id', obtenerCanchaPorId);
router.post('/', upload.single('imagen'), crearCancha);
router.put('/:id', upload.single('imagen'), actualizarCancha);
router.delete('/:id', eliminarCancha);

export default router;
