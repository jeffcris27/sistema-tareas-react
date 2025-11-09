const express = require('express');
const router = express.Router();

// GET /api/estados/proceso - Obtener todos los estados de proceso
router.get('/proceso', async (req, res) => {
  try {
    const estadosProceso = ['Asignado', 'Iniciado', 'Atendido', 'Devuelto', 'Cerrado', 'Rechazado'];
    res.json(estadosProceso);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener estados de proceso' });
  }
});

// GET /api/estados/solucion - Obtener todos los estados de solución
router.get('/solucion', async (req, res) => {
  try {
    const estadosSolucion = [
      'Por Iniciar',
      'En Análisis',
      'Raíz Identificada',
      'Pase / Solución en Ejecución',
      'Detenido',
      ''
    ];
    res.json(estadosSolucion);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener estados de solución' });
  }
});

module.exports = router;
