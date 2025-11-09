const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { getConnection, dbConfig } = require('../config/database');

/**
 * POST /api/auth/login
 * Autenticar usuario y generar token JWT
 */
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Usuario y contraseña son requeridos' });
    }

    let usuario = null;

    // Buscar usuario según tipo de BD
    if (dbConfig.type === 'mysql') {
      const connection = getConnection();
      const [rows] = await connection.query(
        'SELECT * FROM usuarios WHERE username = ?',
        [username]
      );
      usuario = rows[0];
    } else if (dbConfig.type === 'mongodb') {
      const db = getConnection();
      usuario = await db.collection('usuarios').findOne({ username });
    }

    if (!usuario) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Verificar contraseña
    // Nota: En producción, las contraseñas deben estar hasheadas
    // const passwordMatch = await bcrypt.compare(password, usuario.password);
    const passwordMatch = password === usuario.password; // Solo para desarrollo

    if (!passwordMatch) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Generar token JWT
    const token = jwt.sign(
      {
        id: usuario.id,
        username: usuario.username,
        rol: usuario.rol
      },
      process.env.JWT_SECRET || 'secret_key',
      { expiresIn: '24h' }
    );

    // No enviar la contraseña en la respuesta
    const { password: _, ...usuarioSinPassword } = usuario;

    res.json({
      usuario: usuarioSinPassword,
      token
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ error: 'Error al autenticar usuario' });
  }
});

/**
 * Middleware para verificar token JWT
 */
function verificarToken(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_key');
    req.usuario = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido o expirado' });
  }
}

module.exports = router;
module.exports.verificarToken = verificarToken;
