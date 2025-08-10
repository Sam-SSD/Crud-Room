# CrudRoom

API RESTful para gestionar salas, empleados y reservas en una organización. Construida con Node.js, Express y MySQL. Incluye creación automática del esquema, script de seed y colección de Postman para probar rápidamente.

---

## 🚀 Características
- CRUD completo de Salas y Empleados.
- Gestión de Reservas con relaciones y consultas útiles:
	- Buscar reservas por empleado (nombre o correo).
	- Buscar por sala y fecha.
	- Empleados con múltiples reservas.
	- Disponibilidad de una sala en una fecha.
- Creación automática de tablas al iniciar el servidor.
- Script de seed con datos de ejemplo listos para usar.
- Colección de Postman incluida para pruebas.

---

## 📁 Estructura del Proyecto
```
crud-room/
├── app.js                     # Entrada del servidor Express
├── .env                       # Variables de entorno (no commitear)
├── seed.js                    # Script para insertar datos de ejemplo
├── CrudRoom API.postman_collection.json  # Colección Postman
├── db/
│   ├── index.js               # Pool de conexión MySQL (mysql2/promise)
│   └── initDB.js              # Creación de tablas si no existen
├── models/
│   ├── Empleado.js            # Modelo Empleado
│   ├── Reserva.js             # Modelo Reserva
│   └── Sala.js                # Modelo Sala
├── routes/
│   ├── empleados.js           # Rutas REST para empleados
│   ├── reservas.js            # Rutas REST y consultas para reservas
│   └── salas.js               # Rutas REST para salas
├── package.json
└── README.md
```

---

## 🧰 Requisitos previos
- Node.js 18+ y npm
- MySQL 8.x en ejecución (local o remoto)

---

## 🔧 Configuración e Instalación

1) Clona el repositorio
```powershell
git clone https://github.com/Sam-SSD/Crud-Room.git
cd crud-room
```

2) Instala dependencias
```powershell
npm install
```

3) Crea la base de datos en MySQL (ajusta puerto/usuario si aplica)
```sql
CREATE DATABASE crudroom CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

4) Crea tu archivo `.env`

Este proyecto incluye `/.env` en `.gitignore`, por lo que no se sube a GitHub. Debes crearlo localmente con el siguiente contenido. Importante: no uses comillas en los valores (por ejemplo, DB_NAME=crudroom).

```
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=root
DB_NAME=crudroom
```

Nota: si tu MySQL escucha en el puerto por defecto, usa `DB_PORT=3306`.

5) Inicia el servidor (creará tablas automáticamente si no existen)
```powershell
npm start
```

6) (Opcional) Inserta datos de ejemplo
```powershell
node .\seed.js
```

Servidor disponible por defecto en: http://localhost:3000

---

## 🧪 Pruebas con Postman
- Importa `CrudRoom API.postman_collection.json` en Postman.
- La variable `baseURL` ya apunta a `http://localhost:3000`.
- Incluye ejemplos para crear/consultar Salas, Empleados y Reservas, además de consultas avanzadas.

---

## 🧷 Modelos de Datos (Esquema)

- salas
	- id_sala (PK, INT, AUTO_INCREMENT)
	- nombre (VARCHAR)
	- capacidad (INT)
	- responsable (VARCHAR)

- empleados
	- id_empleado (PK, INT, AUTO_INCREMENT)
	- nombre (VARCHAR)
	- correo (VARCHAR, UNIQUE)

- reservas
	- id_reserva (PK, INT, AUTO_INCREMENT)
	- id_sala (FK → salas.id_sala)
	- id_empleado (FK → empleados.id_empleado)
	- fecha (DATE)
	- hora_inicio (TIME)
	- hora_fin (TIME)

---

## 📡 Endpoints Principales

Base URL: `http://localhost:3000`

### Salas
- GET `/salas` — Listar todas las salas
- GET `/salas/:id` — Obtener sala por ID
- POST `/salas` — Crear sala
	- Body JSON: `{ "nombre": "Sala X", "capacidad": 8, "responsable": "Nombre" }`
- PUT `/salas/:id` — Actualizar sala
	- Body JSON: igual a POST
- DELETE `/salas/:id` — Eliminar sala

### Empleados
- GET `/empleados` — Listar empleados
- GET `/empleados/:id` — Obtener empleado por ID
- POST `/empleados` — Crear empleado
	- Body JSON: `{ "nombre": "Juan Pérez", "correo": "jperez@crud.com" }`
- PUT `/empleados/:id` — Actualizar empleado
	- Body JSON: igual a POST
- DELETE `/empleados/:id` — Eliminar empleado

### Reservas
- GET `/reservas` — Listar reservas con detalles (join de sala y empleado)
- POST `/reservas` — Crear reserva
	- Body JSON: `{ "id_sala": 1, "id_empleado": 2, "fecha": "2025-08-10", "hora_inicio": "09:00:00", "hora_fin": "10:00:00" }`
- GET `/reservas/buscar-empleado?valor=texto` — Buscar por nombre o correo del empleado
- GET `/reservas/buscar-sala-fecha?sala=Sala%20X&fecha=YYYY-MM-DD` — Buscar por sala y fecha
- GET `/reservas/frecuentes` — Empleados con más de una reserva
- GET `/reservas/disponibilidad?sala=Sala%20X&fecha=YYYY-MM-DD` — Tramos ocupados de la sala en esa fecha

Respuestas típicas:
- 201 Created con `{ id: <nuevo_id> }` al crear.
- 204 No Content en actualizaciones/eliminaciones exitosas.
- 500 con `{ error: "mensaje" }` ante errores del servidor/base de datos.

---

## ⚡ Prueba Rápida (cURL en Windows)

Crear una sala:
```powershell
curl -X POST "http://localhost:3000/salas" ^
	-H "Content-Type: application/json" ^
	-d "{\"nombre\":\"Sala Test\",\"capacidad\":5,\"responsable\":\"Test\"}"
```

Listar reservas con detalles:
```powershell
curl "http://localhost:3000/reservas"
```

Buscar por empleado:
```powershell
curl "http://localhost:3000/reservas/buscar-empleado?valor=juan"
```

---

## 🧭 Notas y buenas prácticas
- Este proyecto es un backend simple para propósitos educativos o prototipos. No implementa autenticación ni validaciones avanzadas.
- Si usas XAMPP/MAMP/Docker, ajusta `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS` y `DB_NAME` en `.env`.
- Asegúrate de que `DB_NAME` no tenga comillas en `.env`.
- El script `seed.js` asume IDs existentes (1, 2, 3). Úsalo en una base limpia o ajusta los IDs según tus datos.

---

## 🧩 Tecnologías
- Node.js + Express
- MySQL (mysql2/promise)
- dotenv
- CORS

---

## 🛠️ Scripts npm
- `npm start` — Inicia el servidor Express (crea tablas si no existen).

Opcional: puedes ejecutar `node seed.js` para cargar datos de ejemplo.

---

## ❓ Troubleshooting
- Error de conexión MySQL:
	- Verifica `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS`, `DB_NAME`.
	- Comprueba que el servicio MySQL esté activo y que el puerto sea accesible.
	- Crea la base `crudroom` manualmente si no existe.
- Puerto en uso (3000):
	- Cambia `PORT` en `.env` o libera el puerto.
- Seed falla por conflicto de claves/fechas:
	- Limpia tablas o ajusta los datos de `seed.js`.

---
