import { pool } from '../config/db.js';

// GET /api/proyectos
export const getProyectos = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id_proyecto, nombre, descripcion, created_at FROM public.proyecto ORDER BY id_proyecto ASC'
        );
        res.json(result.rows);
    } catch (error) {
        console.error('Error al obtener proyectos:', error);
        res.status(500).json({ error: 'Error interno al obtener los proyectos' });
    }
};

// GET /api/proyectos/:id
export const getProyectoById = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await pool.query(
            'SELECT id_proyecto, nombre, descripcion, created_at FROM public.proyecto WHERE id_proyecto = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Proyecto no encontrado' });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error('Error al obtener el proyecto:', error);
        res.status(500).json({ error: 'Error interno al obtener el proyecto' });
    }
};

// POST /api/proyectos
export const createProyecto = async (req, res) => {
    const { nombre, descripcion } = req.body;

    if (!nombre || !nombre.trim()) {
        return res.status(400).json({ error: 'El nombre del proyecto es obligatorio' });
    }

    try {
        const result = await pool.query(
            `INSERT INTO public.proyecto (nombre, descripcion)
       VALUES ($1, $2)
       RETURNING id_proyecto, nombre, descripcion, created_at`,
            [nombre.trim(), descripcion ?? null]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Error al crear proyecto:', error);
        res.status(500).json({ error: 'Error interno al crear el proyecto' });
    }
};

// PUT /api/proyectos/:id
export const updateProyecto = async (req, res) => {
    const { id } = req.params;
    const { nombre, descripcion } = req.body;

    if (!nombre || !nombre.trim()) {
        return res.status(400).json({ error: 'El nombre del proyecto es obligatorio' });
    }

    try {
        const result = await pool.query(
            `UPDATE public.proyecto
       SET nombre = $1, descripcion = $2
       WHERE id_proyecto = $3
       RETURNING id_proyecto, nombre, descripcion, created_at`,
            [nombre.trim(), descripcion ?? null, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Proyecto no encontrado' });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error('Error al actualizar proyecto:', error);
        res.status(500).json({ error: 'Error interno al actualizar el proyecto' });
    }
};

// DELETE /api/proyectos/:id
export const deleteProyecto = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await pool.query(
            'DELETE FROM public.proyecto WHERE id_proyecto = $1 RETURNING id_proyecto',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Proyecto no encontrado' });
        }

        res.status(204).send();
    } catch (error) {
        console.error('Error al eliminar proyecto:', error);
        res.status(500).json({ error: 'Error interno al eliminar el proyecto' });
    }
};