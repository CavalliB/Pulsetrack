# PulseTrack

Sistema de gestión de proyectos y tickets, desarrollado con **React**, **Node.js** y **PostgreSQL**.

> Esta guía explica cómo levantar la base de datos local para trabajar con el proyecto.

## Contenido

- [Estructura del proyecto](#estructura-del-proyecto)
- [Requisitos](#requisitos)
- [Configurar la base de datos](#configurar-la-base-de-datos)
- [Comandos útiles](#comandos-útiles)
- [Solución de problemas](#solución-de-problemas)

## Estructura del proyecto

```text
pulsetrack/
├── client/                 # Frontend (React)
├── server/                 # Backend (Node.js / Express)
├── database/
│   ├── 001_schema.sql      # Estructura de la base de datos
│   └── 002_seed.sql        # Datos de prueba
├── docker-compose.yml      # PostgreSQL 17 y volumen persistente
├── .env.example            # Referencia de variables de entorno
└── README.md
```

## Requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Windows o macOS), o Docker en Linux.
- Un cliente SQL como [DBeaver](https://dbeaver.io/) (opcional).

## Configurar la base de datos

### 1. Configurá las variables de entorno

Copiá `.env.example` como `.env` y completá tus valores locales. `DB_PASSWORD` es obligatorio.

```dotenv
DB_HOST=localhost
DB_PORT=5432
DB_NAME=pulsetrack
DB_USER=postgres
DB_PASSWORD=tu_clave_local
```

### 2. Iniciá PostgreSQL

Desde la raíz del proyecto, ejecutá:

```bash
docker compose up -d
```

Esto inicia PostgreSQL 17. Si el puerto `5432` ya está ocupado, cambiá `DB_PORT` en `.env` (por ejemplo, a `5433`) y volvé a iniciar el servicio.

### 3. Creá las tablas

Podés ejecutar el script desde DBeaver, conectado a `localhost` (o al puerto configurado), con la base `pulsetrack` y el usuario definido en `.env`. También podés hacerlo desde la terminal:

```bash
docker exec -i pulsetrack-db psql -U postgres -d pulsetrack < database/001_schema.sql
```

### 4. Cargá datos de prueba (opcional)

```bash
docker exec -i pulsetrack-db psql -U postgres -d pulsetrack < database/002_seed.sql
```

> **Inicialización automática:** si descomentás los montajes de scripts en `docker-compose.yml` antes de iniciar PostgreSQL por primera vez, Docker los ejecutará automáticamente al crear el volumen vacío. Esta inicialización no se repite si el volumen ya existe.

## Comandos útiles

Ver los logs de PostgreSQL:

```bash
docker compose logs -f db
```

Detener los servicios sin borrar los datos:

```bash
docker compose down
```

Los datos se conservan en el volumen `pgdata` y estarán disponibles la próxima vez que inicies el servicio.

## Solución de problemas

### Error de zona horaria en DBeaver (Windows)

Si DBeaver muestra `invalid value for parameter "TimeZone": "America/Buenos_Aires"`, editá `dbeaver.ini` en la carpeta de instalación de DBeaver. Abrí el editor como administrador y agregá al final:

```text
-Duser.timezone=America/Argentina/Buenos_Aires
```
