import { pool } from '../config/db.js';
import bcrypt from 'bcrypt';
import { esEmailValido } from '../utils/validators.js';

// GET /api/usuarios
export const getUsuarios = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id_usuario, nombre, email, created_at FROM public.usuario ORDER BY id_usuario ASC'
        );
        res.json(result.rows);
    } catch (error) {
        console.error('Error al obtener usuarios:', error);
        res.status(500).json({ error: 'Error interno al obtener los usuarios' });
    }
};

// GET /api/usuarios/:id
export const getUsuarioById = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await pool.query(
            'SELECT id_usuario, nombre, email, created_at FROM public.usuario WHERE id_usuario = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error('Error al obtener el usuario:', error);
        res.status(500).json({ error: 'Error interno al obtener el usuario' });
    }
};

// POST /api/usuarios
export const createUsuario = async (req, res) => {
    const { nombre, email, password } = req.body;

    if (typeof nombre !== 'string' || !nombre.trim()) {
        return res.status(400).json({ error: 'El nombre del usuario es obligatorio' });
    }
    const emailNormalizado = email?.trim().toLowerCase();

    if (!emailNormalizado || !esEmailValido(emailNormalizado)) {
        return res.status(400).json({ error: 'El formato del email no es válido' });
    }
    if (typeof password !== 'string' || !password.trim()) {
        return res.status(400).json({ error: 'La contraseña del usuario es obligatoria' });
    }

    try {
        const passwordHash = await bcrypt.hash(password, 10);
        const result = await pool.query(
            `INSERT INTO public.usuario (nombre, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id_usuario, nombre, email, created_at`,
            [nombre.trim(), emailNormalizado, passwordHash]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Error al crear usuario:', error);
        res.status(500).json({ error: 'Error interno al crear el usuario' });
    }
};

// PUT /api/usuarios/:id
export const updateUsuario = async (req, res) => {
    const { id } = req.params;
    const { nombre, email, password } = req.body;

    if (typeof nombre !== 'string' || !nombre.trim()) {
        return res.status(400).json({ error: 'El nombre del usuario es obligatorio' });
    }

    const emailNormalizado = email?.trim().toLowerCase();

    if (!emailNormalizado || !esEmailValido(emailNormalizado)) {
        return res.status(400).json({ error: 'El formato del email no es válido' });
    }
    if (typeof password !== 'string' || !password.trim()) {
        return res.status(400).json({ error: 'La contraseña del usuario es obligatoria' });
    }

    try {
        const passwordHash = await bcrypt.hash(password, 10);
        const result = await pool.query(
            `UPDATE public.usuario
       SET nombre = $1, email = $2, password_hash = $3
       WHERE id_usuario = $4
       RETURNING id_usuario, nombre, email, created_at`,
            [nombre.trim(), email.trim(), passwordHash, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error('Error al actualizar usuario:', error);
        res.status(500).json({ error: 'Error interno al actualizar el usuario' });
    }
};

// DELETE /api/usuarios/:id
export const deleteUsuario = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await pool.query(
            'DELETE FROM public.usuario WHERE id_usuario = $1 RETURNING id_usuario',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }

        res.status(204).send();
    } catch (error) {
        console.error('Error al eliminar usuario:', error);
        res.status(500).json({ error: 'Error interno al eliminar el usuario' });
    }
};