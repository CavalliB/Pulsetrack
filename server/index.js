import express from 'express';
import cors from 'cors';
import { pool } from './config/db.js';
import proyectoRoutes from './routes/proyecto.routes.js';
import usuarioRoutes from './routes/usuario.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use('/api/proyectos', proyectoRoutes);
app.use('/api/usuarios', usuarioRoutes);

// Endpoint de prueba para verificar que la API y la DB responden
app.get('/api/health', async (req, res) => {
    try {
        const result = await pool.query('SELECT NOW()');
        res.json({
            status: 'ok',
            db_time: result.rows[0].now,
        });
    } catch (error) {
        console.error('Error conectando a la base de datos:', error);
        res.status(500).json({ status: 'error', message: 'Error de conexión a la DB' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});