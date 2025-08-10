require('dotenv').config();
const express = require('express');
const app = express();

const initDB = require('./db/initDB');

app.use(express.json());

// Inicializa la DB al arrancar el servidor
initDB().catch(err => {
    console.error('Error al inicializar la base de datos:', err);
    process.exit(1);
});

app.use('/salas', require('./routes/salas'));
app.use('/empleados', require('./routes/empleados'));
app.use('/reservas', require('./routes/reservas'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
