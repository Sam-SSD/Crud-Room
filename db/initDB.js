const db = require('./index');

async function initDB() {

    await db.execute(`
        CREATE TABLE IF NOT EXISTS salas (
            id_sala INT AUTO_INCREMENT PRIMARY KEY,
            nombre VARCHAR(100) NOT NULL,
            capacidad INT NOT NULL,
            responsable VARCHAR(100) NOT NULL
        )
    `);

    await db.execute(`
        CREATE TABLE IF NOT EXISTS empleados (
            id_empleado INT AUTO_INCREMENT PRIMARY KEY,
            nombre VARCHAR(100) NOT NULL,
            correo VARCHAR(100) UNIQUE NOT NULL
        )
    `);

    await db.execute(`
        CREATE TABLE IF NOT EXISTS reservas (
            id_reserva INT AUTO_INCREMENT PRIMARY KEY,
            id_sala INT,
            id_empleado INT,
            fecha DATE NOT NULL,
            hora_inicio TIME NOT NULL,
            hora_fin TIME NOT NULL,
            FOREIGN KEY (id_sala) REFERENCES salas(id_sala),
            FOREIGN KEY (id_empleado) REFERENCES empleados(id_empleado)
        )
    `);

    console.log('✔ Base de datos y tablas inicializadas correctamente.');
}

module.exports = initDB;
