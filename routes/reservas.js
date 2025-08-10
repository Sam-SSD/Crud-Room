const express = require('express');
const router = express.Router();
const Reserva = require('../models/Reserva');

// Crear reserva
router.post('/', async (req, res) => {
    try {
        const id = await Reserva.crear(req.body);
        res.status(201).json({ id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Obtener todas las reservas con detalles
router.get('/', async (req, res) => {
    try {
        const reservas = await Reserva.obtenerTodasConDetalles();
        res.json(reservas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Buscar reservas por empleado (nombre o correo)
router.get('/buscar-empleado', async (req, res) => {
    try {
        const { valor } = req.query;
        const resultados = await Reserva.buscarPorEmpleado(valor);
        res.json(resultados);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Buscar reservas por sala y fecha
router.get('/buscar-sala-fecha', async (req, res) => {
    try {
        const { sala, fecha } = req.query;
        const resultados = await Reserva.buscarPorSalaYFecha(sala, fecha);
        res.json(resultados);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Empleados con más de una reserva
router.get('/frecuentes', async (req, res) => {
    try {
        const resultados = await Reserva.empleadosFrecuentes();
        res.json(resultados);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Disponibilidad de una sala por fecha
router.get('/disponibilidad', async (req, res) => {
    try {
        const { sala, fecha } = req.query;
        const horas = await Reserva.disponibilidadSala(sala, fecha);
        res.json(horas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
