require('dotenv').config();
const mysql = require('mysql2/promise');

async function seedData() {
    try {
        const db = await mysql.createPool({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            user: process.env.DB_USER,
            password: process.env.DB_PASS,
            database: process.env.DB_NAME
        });

        // Salas
        await db.execute(`
            INSERT INTO salas (nombre, capacidad, responsable)
            VALUES 
                ('Sala Innovación', 10, 'Laura Torres'),
                ('Sala Creatividad', 6, 'Carlos Martínez'),
                ('Sala Estrategia', 8, 'Laura Torres')
        `);

        // Empleados
        await db.execute(`
            INSERT INTO empleados (nombre, correo)
            VALUES 
                ('Juan Pérez', 'jperez@crud.com'),
                ('Ana Gómez', 'agomez@crud.com'),
                ('Pedro Ríos', 'prios@crud.com')
        `);

        // Reservas
        await db.execute(`
            INSERT INTO reservas (id_sala, id_empleado, fecha, hora_inicio, hora_fin)
            VALUES 
                (1, 1, '2025-08-10', '09:00:00', '10:00:00'),
                (1, 2, '2025-08-10', '11:00:00', '12:00:00'),
                (2, 1, '2025-08-11', '14:00:00', '15:00:00'),
                (3, 3, '2025-08-12', '08:00:00', '09:00:00')
        `);

        console.log('✅ Datos de prueba insertados correctamente.');
    } catch (error) {
        console.error('❌ Error al insertar datos:', error);
    } finally {
        process.exit();
    }
}

seedData();
