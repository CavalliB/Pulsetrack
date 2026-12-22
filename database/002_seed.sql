-- 1. Proyectos
INSERT INTO public.proyecto (nombre, descripcion) VALUES
('PulseTrack Web', 'Frontend y backend del gestor de tickets'),
('App Mobile', 'Aplicación móvil para soporte en campo');

-- 2. Usuarios
INSERT INTO public.usuario (nombre, email, password_hash) VALUES
('Ana López', 'ana@pulsetrack.com', 'hash_ficticio_1'),
('Lucas Pérez', 'lucas@pulsetrack.com', 'hash_ficticio_2'),
('Sofía Díaz', 'sofia@pulsetrack.com', 'hash_ficticio_3');

-- 3. Asignación de usuarios a proyectos (proyecto_usuario)
-- Proyecto 1: Ana (admin) y Lucas (dev)
-- Proyecto 2: Sofía (admin)
INSERT INTO public.proyecto_usuario (id_proyecto, id_usuario, rol) VALUES
(1, 1, 'admin'),
(1, 2, 'dev'),
(2, 3, 'admin');

-- 4. Tickets
-- Ticket en Proyecto 1, creado por Ana (1) y asignado a Lucas (2)
INSERT INTO public.ticket (id_proyecto, id_creador, id_asignado, nombre, estado, prioridad, descripcion) VALUES
(1, 1, 2, 'Corregir error de login', 'abierto', 'alta', 'Al ingresar con email vacío devuelve 500'),
(1, 2, NULL, 'Agregar filtros por prioridad', 'en_progreso', 'media', 'Permitir filtrar la lista de tickets');

-- Ticket en Proyecto 2, creado por Sofía (3)
INSERT INTO public.ticket (id_proyecto, id_creador, id_asignado, nombre, estado, prioridad, descripcion) VALUES
(2, 3, 3, 'Configurar notificaciones push', 'abierto', 'alta', 'Integrar Firebase Cloud Messaging');

-- 5. Comentarios
-- Ana (1) y Lucas (2) comentan en el Ticket 1 del Proyecto 1
INSERT INTO public.comentario (id_ticket, id_proyecto, id_usuario, descripcion) VALUES
(1, 1, 1, 'Ya pude reproducir el error en local.'),
(1, 1, 2, 'Perfecto, lo reviso hoy a la tarde.');