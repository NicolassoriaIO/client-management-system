# Tienda moda-urbana — Gestión de clientes

Tienda moda-urbana es una tienda de ropa ficticia que necesita reemplazar su registro en papel. El módulo permite listar clientes, buscarlos por nombre, registrar nuevos clientes y consultar o editar sus datos desde una computadora o un celular.

**Estado actual:** el módulo implementa las tres pantallas del prototipo: listado, formulario y detalle. El mismo formulario sirve para registrar y editar. El listado usa una tabla en computadora y tarjetas en celular.

[Ver el diseño en Figma](https://www.figma.com/design/7kfY1WQnYWkxZJf0vgwwGt/Moda-Urbana---Gestion-de-Clientes?node-id=0-1) · [Ver el repositorio `client-management-system`](https://github.com/NicolassoriaIO/client-management-system)

## Tecnologías y estructura

El proyecto separa el frontend del backend y usa una estructura inspirada en MVC:

| Carpeta | Responsabilidad |
| --- | --- |
| `frontend/` | Vista: interfaz en React y TypeScript con Vite. |
| `backend/` | API REST en NestJS y TypeScript. Los controladores reciben las solicitudes, los servicios contienen la lógica y TypeORM accede a MySQL. |

## Configuración local

Necesitas **Node.js 24 LTS** actualizado (24.11 o superior), npm y **MySQL Server**. MySQL Workbench es opcional: también puedes ejecutar los comandos SQL desde la terminal de MySQL.

### 1. Instalar dependencias

Si aún no tienes una copia local:

```bash
git clone https://github.com/NicolassoriaIO/client-management-system.git
cd client-management-system
```

Desde la raíz del repositorio:

```bash
npm ci --prefix frontend
npm ci --prefix backend
```

### 2. Preparar MySQL

Abre una pestaña SQL en MySQL Workbench con una cuenta administradora, por ejemplo `root`. Si ya tienes la base, la tabla o el usuario, ejecuta solo las instrucciones de creación que falten.

#### Crear la base y la tabla

**El nombre de la base es configurable.** `moda_urbana` es solo un ejemplo y no tiene que coincidir con el nombre del repositorio. Si prefieres otro, como `clientes_local`, reemplaza `moda_urbana` en todos los comandos SQL de esta sección (incluidos `GRANT` y las consultas de verificación) y usa el mismo valor en `DB_NAME` en `backend/.env`. La tabla sí debe llamarse `clientes`, porque así está definida en la entidad de TypeORM.

```sql
CREATE DATABASE moda_urbana CHARACTER SET utf8mb4;
USE moda_urbana;

CREATE TABLE clientes (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  apellido VARCHAR(255) NOT NULL,
  telefono VARCHAR(255) NOT NULL,
  correo VARCHAR(255) NULL
);
```

#### Crear el usuario de la aplicación

`moda_app` es un nombre de ejemplo. Puedes elegir otro, pero debes usarlo en `CREATE USER`, en `GRANT` y en `DB_USER`. Reemplaza el marcador de contraseña **antes de ejecutar el comando**, sin guardar la contraseña real en este README.

```sql
CREATE USER 'moda_app'@'localhost'
IDENTIFIED BY 'REEMPLAZA_ESTO_POR_TU_CONTRASEÑA';

GRANT SELECT, INSERT, UPDATE
ON moda_urbana.*
TO 'moda_app'@'localhost';
```

La aplicación no se conecta como `root`. TypeORM tiene `synchronize: false`, así que no crea ni modifica la tabla al arrancar.

#### Verificar la configuración

Desde la conexión administradora:

```sql
SHOW CREATE DATABASE moda_urbana;
SHOW COLUMNS FROM moda_urbana.clientes;
SHOW GRANTS FOR 'moda_app'@'localhost';
```

Luego abre una conexión con `moda_app` y ejecuta esta consulta. Si la tabla está vacía, que no devuelva filas es normal:

```sql
SELECT id, nombre, apellido, telefono, correo
FROM moda_urbana.clientes
LIMIT 5;
```

#### Ajustar una base existente (solo si hace falta)

Si la base ya existe con otro conjunto de caracteres, cambia el valor predeterminado para las tablas nuevas. Este comando no convierte las columnas existentes:

```sql
ALTER DATABASE moda_urbana CHARACTER SET utf8mb4;
```

Si la columna `telefono` ya existe como `VARCHAR(255)` pero permite `NULL`, corrige primero las filas que tengan ese valor y luego ejecuta:

```sql
ALTER TABLE moda_urbana.clientes
MODIFY COLUMN telefono VARCHAR(255) NOT NULL;
```

### 3. Configurar el backend

Crea `backend/.env` con tus valores locales. Usa el host con el que puedas conectarte desde tu equipo y pon en `DB_NAME` el nombre de la base que elegiste:

```dotenv
DB_HOST=localhost
DB_PORT=3306
DB_USER=moda_app
DB_PASSWORD="REEMPLAZA_ESTO_POR_TU_CONTRASEÑA"
DB_NAME=moda_urbana
```

`backend/.env` está excluido por `.gitignore`. No subas ese archivo ni publiques las credenciales.

### 4. Iniciar el proyecto

Desde la raíz, ejecuta cada comando en una terminal distinta:

```bash
npm --prefix backend run start:dev
```

```bash
npm --prefix frontend run dev
```

- **API de clientes:** <http://localhost:3000/clientes>. Si la tabla está vacía, `GET /clientes` devuelve `[]`.
- **Frontend:** abre la URL que indique Vite, normalmente <http://localhost:5173>. Vite reenvía las solicitudes de `/api` al backend local, por lo que no necesitas un `.env` para el frontend durante el desarrollo.

Para servir el `build` fuera de Vite, configura el servidor web para entregar `index.html` en las rutas de React. Puedes reenviar `/api` a NestJS en el mismo origen, o definir `VITE_API_URL` antes de compilar si utilizas una URL de API con el CORS correspondiente.
