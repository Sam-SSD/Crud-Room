const db = require('../db');

const Sala = {
    async crear(datos) {
        const [res] = await db.execute(`
            INSERT INTO salas (nombre, capacidad, responsable)
            VALUES (?, ?, ?)`,
            [datos.nombre, datos.capacidad, datos.responsable]);
        return res.insertId;
    },

    async obtenerTodas() {
        const [rows] = await db.execute('SELECT * FROM salas');
        return rows;
    },

    async obtenerPorId(id) {
        const [rows] = await db.execute('SELECT * FROM salas WHERE id_sala = ?', [id]);
        return rows[0];
    },

    async actualizar(id, datos) {
        await db.execute(`
            UPDATE salas
            SET nombre = ?, capacidad = ?, responsable = ?
            WHERE id_sala = ?`,
            [datos.nombre, datos.capacidad, datos.responsable, id]);
    },

    async eliminar(id) {
        await db.execute('DELETE FROM salas WHERE id_sala = ?', [id]);
    }
};

module.exports = Sala;
