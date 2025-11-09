const express = require('express');
const router = express.Router();
const { getConnection, dbConfig } = require('../config/database');

// GET /api/usuarios
router.get('/', async (req, res) => {
  try {
    let usuarios = [];
    if (dbConfig.type === 'mysql') {
      const [rows] = await getConnection().query('SELECT * FROM usuarios');
      usuarios = rows;
    } else if (dbConfig.type === 'mongodb') {
      usuarios = await getConnection().collection('usuarios').find({}).toArray();
    }
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener usuarios' });
  }
});

// POST /api/usuarios
router.post('/', async (req, res) => {
  try {
    const usuario = req.body;
    if (dbConfig.type === 'mysql') {
      const [result] = await getConnection().query(
        'INSERT INTO usuarios (username, password, nombre, rol, analista_id, equipo) VALUES (?, ?, ?, ?, ?, ?)',
        [usuario.username, usuario.password, usuario.nombre, usuario.rol, usuario.analistaId, usuario.equipo]
      );
      usuario.id = result.insertId.toString();
    } else if (dbConfig.type === 'mongodb') {
      usuario.id = new Date().getTime().toString();
      await getConnection().collection('usuarios').insertOne(usuario);
    }
    res.status(201).json(usuario);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear usuario' });
  }
});

// PUT /api/usuarios/:id
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const datos = req.body;
    if (dbConfig.type === 'mysql') {
      await getConnection().query(
        'UPDATE usuarios SET username = ?, nombre = ?, rol = ?, analista_id = ?, equipo = ? WHERE id = ?',
        [datos.username, datos.nombre, datos.rol, datos.analistaId, datos.equipo, id]
      );
    } else if (dbConfig.type === 'mongodb') {
      await getConnection().collection('usuarios').updateOne({ id }, { $set: datos });
    }
    res.json({ ...datos, id });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar usuario' });
  }
});

// DELETE /api/usuarios/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (dbConfig.type === 'mysql') {
      await getConnection().query('DELETE FROM usuarios WHERE id = ?', [id]);
    } else if (dbConfig.type === 'mongodb') {
      await getConnection().collection('usuarios').deleteOne({ id });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar usuario' });
  }
});

module.exports = router;
