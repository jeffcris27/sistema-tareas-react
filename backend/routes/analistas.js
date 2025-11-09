const express = require('express');
const router = express.Router();
const { getConnection, dbConfig } = require('../config/database');

router.get('/', async (req, res) => {
  try {
    let analistas = [];
    if (dbConfig.type === 'mysql') {
      const [rows] = await getConnection().query('SELECT * FROM analistas');
      analistas = rows;
    } else if (dbConfig.type === 'mongodb') {
      analistas = await getConnection().collection('analistas').find({}).toArray();
    }
    res.json(analistas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener analistas' });
  }
});

router.post('/', async (req, res) => {
  try {
    const analista = req.body;
    if (dbConfig.type === 'mysql') {
      await getConnection().query(
        'INSERT INTO analistas (id, nombre, equipo) VALUES (?, ?, ?)',
        [analista.id, analista.nombre, analista.equipo]
      );
    } else if (dbConfig.type === 'mongodb') {
      await getConnection().collection('analistas').insertOne(analista);
    }
    res.status(201).json(analista);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear analista' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const datos = req.body;
    if (dbConfig.type === 'mysql') {
      await getConnection().query(
        'UPDATE analistas SET nombre = ?, equipo = ? WHERE id = ?',
        [datos.nombre, datos.equipo, id]
      );
    } else if (dbConfig.type === 'mongodb') {
      await getConnection().collection('analistas').updateOne({ id }, { $set: datos });
    }
    res.json({ ...datos, id });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar analista' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (dbConfig.type === 'mysql') {
      await getConnection().query('DELETE FROM analistas WHERE id = ?', [id]);
    } else if (dbConfig.type === 'mongodb') {
      await getConnection().collection('analistas').deleteOne({ id });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar analista' });
  }
});

module.exports = router;
