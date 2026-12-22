CREATE TABLE public.proyecto (
    id_proyecto INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre      VARCHAR(100) NOT NULL,
    descripcion TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.usuario (
    id_usuario    INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nombre        VARCHAR(100) NOT NULL,
    email         VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.proyecto_usuario (
    id_proyecto INT NOT NULL,
    id_usuario  INT NOT NULL,
    rol         VARCHAR(50) NOT NULL,
    PRIMARY KEY (id_proyecto, id_usuario),
    CONSTRAINT fk_proyecto_usuario_proyecto
        FOREIGN KEY (id_proyecto) REFERENCES public.proyecto(id_proyecto) ON DELETE CASCADE,
    CONSTRAINT fk_proyecto_usuario_usuario
        FOREIGN KEY (id_usuario) REFERENCES public.usuario(id_usuario) ON DELETE CASCADE,
    CONSTRAINT chk_proyecto_usuario_rol
        CHECK (rol IN ('admin', 'dev', 'soporte', 'viewer'))
);

CREATE TABLE public.ticket (
    id_ticket   INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_proyecto INT NOT NULL,
    id_creador  INT NOT NULL,
    id_asignado INT,
    nombre      VARCHAR(150) NOT NULL,
    estado      VARCHAR(50) NOT NULL DEFAULT 'abierto',
    prioridad   VARCHAR(50) NOT NULL,
    descripcion TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_ticket_proyecto UNIQUE (id_proyecto, id_ticket),
    CONSTRAINT fk_ticket_proyecto
        FOREIGN KEY (id_proyecto) REFERENCES public.proyecto(id_proyecto) ON DELETE CASCADE,
    CONSTRAINT fk_ticket_creador
        FOREIGN KEY (id_proyecto, id_creador) REFERENCES public.proyecto_usuario(id_proyecto, id_usuario) ON DELETE RESTRICT,
    CONSTRAINT fk_ticket_asignado
        FOREIGN KEY (id_proyecto, id_asignado) REFERENCES public.proyecto_usuario(id_proyecto, id_usuario) ON DELETE SET NULL (id_asignado),
    CONSTRAINT chk_ticket_estado
        CHECK (estado IN ('abierto', 'en_progreso', 'en_revision', 'cerrado')),
    CONSTRAINT chk_ticket_prioridad
        CHECK (prioridad IN ('baja', 'media', 'alta', 'critica'))
);

CREATE TABLE public.comentario (
    id_comentario INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_ticket     INT NOT NULL,
    id_proyecto   INT NOT NULL,
    id_usuario    INT NOT NULL,
    descripcion   TEXT NOT NULL,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT fk_comentario_ticket_proyecto
        FOREIGN KEY (id_proyecto, id_ticket) REFERENCES public.ticket(id_proyecto, id_ticket) ON DELETE CASCADE,
    CONSTRAINT fk_comentario_proyecto_usuario
        FOREIGN KEY (id_proyecto, id_usuario) REFERENCES public.proyecto_usuario(id_proyecto, id_usuario) ON DELETE RESTRICT
);