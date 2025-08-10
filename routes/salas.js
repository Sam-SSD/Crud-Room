const express = require('express');
const router = express.Router();
const Sala = require('../models/Sala');

// Crear sala
router.post('/', async (req, res) => {
    try {
        const id = await Sala.crear(req.body);
        res.status(201).json({ id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Obtener todas las salas
router.get('/', async (req, res) => {
    try {
        const salas = await Sala.obtenerTodas();
        res.json(salas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Obtener sala por ID
router.get('/:id', async (req, res) => {
    try {
        const sala = await Sala.obtenerPorId(req.params.id);
        res.json(sala);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Actualizar sala
router.put('/:id', async (req, res) => {
    try {
        await Sala.actualizar(req.params.id, req.body);
        res.sendStatus(204);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Eliminar sala
router.delete('/:id', async (req, res) => {
    try {
        await Sala.eliminar(req.params.id);
        res.sendStatus(204);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
