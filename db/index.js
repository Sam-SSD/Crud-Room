const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
});

pool.getConnection()
    .then(() => console.log('✅ Conexión a la base de datos exitosa.'))
    .catch(err => console.error('❌ Error al conectar a la base de datos:', err));

module.exports = pool;
