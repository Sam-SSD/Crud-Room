const express = require('express');
const router = express.Router();
const Empleado = require('../models/Empleado');

// Crear empleado
router.post('/', async (req, res) => {
    try {
        const id = await Empleado.crear(req.body);
        res.status(201).json({ id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Obtener todos los empleados
router.get('/', async (req, res) => {
    try {
        const empleados = await Empleado.obtenerTodos();
        res.json(empleados);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Obtener empleado por ID
router.get('/:id', async (req, res) => {
    try {
        const empleado = await Empleado.obtenerPorId(req.params.id);
        res.json(empleado);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Actualizar empleado
router.put('/:id', async (req, res) => {
    try {
        await Empleado.actualizar(req.params.id, req.body);
        res.sendStatus(204);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Eliminar empleado
router.delete('/:id', async (req, res) => {
    try {
        await Empleado.eliminar(req.params.id);
        res.sendStatus(204);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
