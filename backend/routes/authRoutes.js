const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { protegerRuta } = require('../middleware/auth');

// Generar JWT
const generarToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d'
  });
};

// @route   POST /api/auth/registro
// @desc    Registrar nuevo usuario
// @access  Public
router.post('/registro', async (req, res) => {
  try {
    const { nombre, email, password, telefono, direccion } = req.body;

    // Validar que los campos requeridos existan
    if (!nombre || !email || !password) {
      return res.status(400).json({ 
        mensaje: 'Por favor completa todos los campos requeridos' 
      });
    }

    // Verificar si el usuario ya existe
    const usuarioExiste = await User.findOne({ email });
    if (usuarioExiste) {
      return res.status(400).json({ 
        mensaje: 'El email ya está registrado' 
      });
    }

    // Crear usuario
    const usuario = await User.create({
      nombre,
      email,
      password,
      telefono,
      direccion
    });

    if (usuario) {
      res.status(201).json({
        _id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
        token: generarToken(usuario._id)
      });
    }
  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({ 
      mensaje: 'Error al registrar usuario',
      error: error.message 
    });
  }
});

// @route   POST /api/auth/login
// @desc    Autenticar usuario
// @access  Public
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validar campos
    if (!email || !password) {
      return res.status(400).json({ 
        mensaje: 'Por favor ingresa email y contraseña' 
      });
    }

    // Buscar usuario (incluir password para comparar)
    const usuario = await User.findOne({ email }).select('+password');

    if (!usuario) {
      return res.status(401).json({ 
        mensaje: 'Credenciales inválidas' 
      });
    }

    // Verificar contraseña
    const passwordCorrecto = await usuario.compararPassword(password);

    if (!passwordCorrecto) {
      return res.status(401).json({ 
        mensaje: 'Credenciales inválidas' 
      });
    }

    res.json({
      _id: usuario._id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol,
      token: generarToken(usuario._id)
    });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ 
      mensaje: 'Error al iniciar sesión',
      error: error.message 
    });
  }
});

// @route   GET /api/auth/perfil
// @desc    Obtener perfil del usuario autenticado
// @access  Private
router.get('/perfil', protegerRuta, async (req, res) => {
  try {
    const usuario = await User.findById(req.usuario._id);
    
    res.json({
      _id: usuario._id,
      nombre: usuario.nombre,
      email: usuario.email,
      telefono: usuario.telefono,
      direccion: usuario.direccion,
      rol: usuario.rol,
      createdAt: usuario.createdAt
    });
  } catch (error) {
    console.error('Error al obtener perfil:', error);
    res.status(500).json({ 
      mensaje: 'Error al obtener perfil',
      error: error.message 
    });
  }
});

// @route   PUT /api/auth/perfil
// @desc    Actualizar perfil del usuario
// @access  Private
router.put('/perfil', protegerRuta, async (req, res) => {
  try {
    const usuario = await User.findById(req.usuario._id);

    if (usuario) {
      usuario.nombre = req.body.nombre || usuario.nombre;
      usuario.telefono = req.body.telefono || usuario.telefono;
      usuario.direccion = req.body.direccion || usuario.direccion;

      if (req.body.password) {
        usuario.password = req.body.password;
      }

      const usuarioActualizado = await usuario.save();

      res.json({
        _id: usuarioActualizado._id,
        nombre: usuarioActualizado.nombre,
        email: usuarioActualizado.email,
        telefono: usuarioActualizado.telefono,
        direccion: usuarioActualizado.direccion,
        rol: usuarioActualizado.rol
      });
    } else {
      res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }
  } catch (error) {
    console.error('Error al actualizar perfil:', error);
    res.status(500).json({ 
      mensaje: 'Error al actualizar perfil',
      error: error.message 
    });
  }
});

module.exports = router;
