const db = require('../db');

const Reserva = {
    async crear(datos) {
        const [res] = await db.execute(`
            INSERT INTO reservas (id_sala, id_empleado, fecha, hora_inicio, hora_fin)
            VALUES (?, ?, ?, ?, ?)`,
            [datos.id_sala, datos.id_empleado, datos.fecha, datos.hora_inicio, datos.hora_fin]);
        return res.insertId;
    },

    async obtenerTodasConDetalles() {
        const [rows] = await db.execute(`
            SELECT r.id_reserva, s.nombre AS sala, s.capacidad, s.responsable,
                   e.nombre AS empleado, e.correo, r.fecha, r.hora_inicio, r.hora_fin
            FROM reservas r
            INNER JOIN salas s ON r.id_sala = s.id_sala
            INNER JOIN empleados e ON r.id_empleado = e.id_empleado`);
        return rows;
    },

    async buscarPorEmpleado(valor) {
        const [rows] = await db.execute(`
            SELECT r.*, s.nombre AS sala, e.nombre AS empleado
            FROM reservas r
            INNER JOIN salas s ON r.id_sala = s.id_sala
            INNER JOIN empleados e ON r.id_empleado = e.id_empleado
            WHERE e.nombre LIKE ? OR e.correo LIKE ?`,
            [`%${valor}%`, `%${valor}%`]);
        return rows;
    },

    async buscarPorSalaYFecha(nombreSala, fecha) {
        const [rows] = await db.execute(`
            SELECT r.*, e.nombre AS empleado
            FROM reservas r
            INNER JOIN salas s ON r.id_sala = s.id_sala
            INNER JOIN empleados e ON r.id_empleado = e.id_empleado
            WHERE s.nombre = ? AND r.fecha = ?`,
            [nombreSala, fecha]);
        return rows;
    },

    async empleadosFrecuentes() {
        const [rows] = await db.execute(`
            SELECT e.nombre, COUNT(*) AS total_reservas
            FROM reservas r
            INNER JOIN empleados e ON r.id_empleado = e.id_empleado
            GROUP BY r.id_empleado
            HAVING total_reservas > 1`);
        return rows;
    },

    async disponibilidadSala(nombreSala, fecha) {
        const [rows] = await db.execute(`
            SELECT r.hora_inicio, r.hora_fin
            FROM reservas r
            INNER JOIN salas s ON r.id_sala = s.id_sala
            WHERE s.nombre = ? AND r.fecha = ?`,
            [nombreSala, fecha]);
        return rows;
    }
};

module.exports = Reserva;
