const db = require('../db');

const Empleado = {
    async crear(datos) {
        const [res] = await db.execute(`
            INSERT INTO empleados (nombre, correo)
            VALUES (?, ?)`, [datos.nombre, datos.correo]);
        return res.insertId;
    },

    async obtenerTodos() {
        const [rows] = await db.execute('SELECT * FROM empleados');
        return rows;
    },

    async obtenerPorId(id) {
        const [rows] = await db.execute('SELECT * FROM empleados WHERE id_empleado = ?', [id]);
        return rows[0];
    },

    async actualizar(id, datos) {
        await db.execute(`
            UPDATE empleados
            SET nombre = ?, correo = ?
            WHERE id_empleado = ?`,
            [datos.nombre, datos.correo, id]);
    },

    async eliminar(id) {
        await db.execute('DELETE FROM empleados WHERE id_empleado = ?', [id]);
    }
};

module.exports = Empleado;
