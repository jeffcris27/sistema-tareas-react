const express = require('express');
const router = express.Router();
const { getConnection, dbConfig } = require('../config/database');

router.get('/', async (req, res) => {
  try {
    let equipos = [];
    if (dbConfig.type === 'mysql') {
      const [rows] = await getConnection().query('SELECT * FROM equipos');
      equipos = rows;
    } else if (dbConfig.type === 'mongodb') {
      equipos = await getConnection().collection('equipos').find({}).toArray();
    }
    res.json(equipos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener equipos' });
  }
});

router.post('/', async (req, res) => {
  try {
    const equipo = req.body;
    if (dbConfig.type === 'mysql') {
      await getConnection().query(
        'INSERT INTO equipos (nombre, descripcion) VALUES (?, ?)',
        [equipo.nombre, equipo.descripcion]
      );
    } else if (dbConfig.type === 'mongodb') {
      await getConnection().collection('equipos').insertOne(equipo);
    }
    res.status(201).json(equipo);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear equipo' });
  }
});

router.put('/:nombre', async (req, res) => {
  try {
    const { nombre } = req.params;
    const datos = req.body;
    if (dbConfig.type === 'mysql') {
      await getConnection().query(
        'UPDATE equipos SET descripcion = ? WHERE nombre = ?',
        [datos.descripcion, nombre]
      );
    } else if (dbConfig.type === 'mongodb') {
      await getConnection().collection('equipos').updateOne({ nombre }, { $set: datos });
    }
    res.json({ ...datos, nombre });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar equipo' });
  }
});

router.delete('/:nombre', async (req, res) => {
  try {
    const { nombre } = req.params;
    if (dbConfig.type === 'mysql') {
      await getConnection().query('DELETE FROM equipos WHERE nombre = ?', [nombre]);
    } else if (dbConfig.type === 'mongodb') {
      await getConnection().collection('equipos').deleteOne({ nombre });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar equipo' });
  }
});

module.exports = router;
