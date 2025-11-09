const express = require('express');
const router = express.Router();
const { getConnection, dbConfig } = require('../config/database');

// GET /api/tareas - Obtener todas las tareas
router.get('/', async (req, res) => {
  try {
    let tareas = [];

    if (dbConfig.type === 'mysql') {
      const connection = getConnection();
      const [rows] = await connection.query(`
        SELECT t.*, a.id as analista_id, a.nombre as analista_nombre, a.equipo as analista_equipo
        FROM tareas t
        LEFT JOIN analistas a ON t.analista_id = a.id
        ORDER BY t.id DESC
      `);
      tareas = rows.map(row => ({
        id: row.id,
        analista: {
          id: row.analista_id,
          nombre: row.analista_nombre,
          equipo: row.analista_equipo
        },
        ticket: row.ticket,
        titulo: row.titulo,
        estadoProceso: row.estado_proceso,
        estadoSolucion: row.estado_solucion,
        prioridad: row.prioridad,
        orden: row.orden,
        fechaProyectada: row.fecha_proyectada,
        comentario: row.comentario
      }));
    } else if (dbConfig.type === 'mongodb') {
      const db = getConnection();
      tareas = await db.collection('tareas').find({}).toArray();
    }

    res.json(tareas);
  } catch (error) {
    console.error('Error al obtener tareas:', error);
    res.status(500).json({ error: 'Error al obtener tareas' });
  }
});

// GET /api/tareas/:id - Obtener una tarea por ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let tarea = null;

    if (dbConfig.type === 'mysql') {
      const connection = getConnection();
      const [rows] = await connection.query('SELECT * FROM tareas WHERE id = ?', [id]);
      tarea = rows[0];
    } else if (dbConfig.type === 'mongodb') {
      const db = getConnection();
      tarea = await db.collection('tareas').findOne({ id });
    }

    if (!tarea) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    res.json(tarea);
  } catch (error) {
    console.error('Error al obtener tarea:', error);
    res.status(500).json({ error: 'Error al obtener tarea' });
  }
});

// POST /api/tareas - Crear una nueva tarea
router.post('/', async (req, res) => {
  try {
    const tarea = req.body;

    if (dbConfig.type === 'mysql') {
      const connection = getConnection();
      const [result] = await connection.query(
        `INSERT INTO tareas (analista_id, ticket, titulo, estado_proceso, estado_solucion, prioridad, orden, fecha_proyectada, comentario)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [tarea.analista.id, tarea.ticket, tarea.titulo, tarea.estadoProceso, tarea.estadoSolucion, tarea.prioridad, tarea.orden, tarea.fechaProyectada, tarea.comentario]
      );
      tarea.id = result.insertId.toString();
    } else if (dbConfig.type === 'mongodb') {
      const db = getConnection();
      tarea.id = new Date().getTime().toString();
      await db.collection('tareas').insertOne(tarea);
    }

    res.status(201).json(tarea);
  } catch (error) {
    console.error('Error al crear tarea:', error);
    res.status(500).json({ error: 'Error al crear tarea' });
  }
});

// PUT /api/tareas/:id - Actualizar una tarea
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const actualizacion = req.body;

    if (dbConfig.type === 'mysql') {
      const connection = getConnection();
      await connection.query(
        `UPDATE tareas SET analista_id = ?, ticket = ?, titulo = ?, estado_proceso = ?, estado_solucion = ?, prioridad = ?, orden = ?, fecha_proyectada = ?, comentario = ? WHERE id = ?`,
        [actualizacion.analista.id, actualizacion.ticket, actualizacion.titulo, actualizacion.estadoProceso, actualizacion.estadoSolucion, actualizacion.prioridad, actualizacion.orden, actualizacion.fechaProyectada, actualizacion.comentario, id]
      );
    } else if (dbConfig.type === 'mongodb') {
      const db = getConnection();
      await db.collection('tareas').updateOne({ id }, { $set: actualizacion });
    }

    res.json({ ...actualizacion, id });
  } catch (error) {
    console.error('Error al actualizar tarea:', error);
    res.status(500).json({ error: 'Error al actualizar tarea' });
  }
});

// DELETE /api/tareas/:id - Eliminar una tarea
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (dbConfig.type === 'mysql') {
      const connection = getConnection();
      await connection.query('DELETE FROM tareas WHERE id = ?', [id]);
    } else if (dbConfig.type === 'mongodb') {
      const db = getConnection();
      await db.collection('tareas').deleteOne({ id });
    }

    res.status(204).send();
  } catch (error) {
    console.error('Error al eliminar tarea:', error);
    res.status(500).json({ error: 'Error al eliminar tarea' });
  }
});

module.exports = router;
