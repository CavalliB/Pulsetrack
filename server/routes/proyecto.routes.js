import { Router } from 'express';
import {
    getProyectos,
    getProyectoById,
    createProyecto,
    updateProyecto,
    deleteProyecto,
} from '../controllers/proyecto.controller.js';

const router = Router();

router.get('/', getProyectos);
router.get('/:id', getProyectoById);
router.post('/', createProyecto);
router.put('/:id', updateProyecto);
router.delete('/:id', deleteProyecto);

export default router;