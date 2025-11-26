const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { protegerRuta, esAdmin } = require('../middleware/auth');

// @route   POST /api/pedidos
// @desc    Crear nuevo pedido
// @access  Private
router.post('/', protegerRuta, async (req, res) => {
  try {
    const { items, total, direccionEnvio, notas } = req.body;

    // Validar que haya items
    if (!items || items.length === 0) {
      return res.status(400).json({ 
        mensaje: 'El pedido debe contener al menos un producto' 
      });
    }

    // Crear pedido
    const pedido = await Order.create({
      usuario: req.usuario._id,
      items,
      total,
      direccionEnvio: direccionEnvio || req.usuario.direccion,
      notas
    });

    const pedidoCompleto = await Order.findById(pedido._id)
      .populate('usuario', 'nombre email')
      .populate('items.producto', 'nombre precio imagenUrl');

    res.status(201).json(pedidoCompleto);
  } catch (error) {
    console.error('Error al crear pedido:', error);
    res.status(500).json({ 
      mensaje: 'Error al crear pedido',
      error: error.message 
    });
  }
});

// @route   GET /api/pedidos/mis-pedidos
// @desc    Obtener pedidos del usuario autenticado
// @access  Private
router.get('/mis-pedidos', protegerRuta, async (req, res) => {
  try {
    const pedidos = await Order.find({ usuario: req.usuario._id })
      .populate('items.producto', 'nombre precio imagenUrl')
      .sort({ createdAt: -1 });

    res.json(pedidos);
  } catch (error) {
    console.error('Error al obtener pedidos:', error);
    res.status(500).json({ 
      mensaje: 'Error al obtener pedidos',
      error: error.message 
    });
  }
});

// @route   GET /api/pedidos/:id
// @desc    Obtener un pedido específico
// @access  Private
router.get('/:id', protegerRuta, async (req, res) => {
  try {
    const pedido = await Order.findById(req.params.id)
      .populate('usuario', 'nombre email telefono')
      .populate('items.producto', 'nombre precio imagenUrl');

    if (!pedido) {
      return res.status(404).json({ mensaje: 'Pedido no encontrado' });
    }

    // Verificar que el pedido pertenezca al usuario o sea admin
    if (pedido.usuario._id.toString() !== req.usuario._id.toString() && req.usuario.rol !== 'admin') {
      return res.status(403).json({ 
        mensaje: 'No tienes permiso para ver este pedido' 
      });
    }

    res.json(pedido);
  } catch (error) {
    console.error('Error al obtener pedido:', error);
    res.status(500).json({ 
      mensaje: 'Error al obtener pedido',
      error: error.message 
    });
  }
});

// @route   GET /api/pedidos
// @desc    Obtener todos los pedidos (solo admin)
// @access  Private/Admin
router.get('/', protegerRuta, esAdmin, async (req, res) => {
  try {
    const pedidos = await Order.find()
      .populate('usuario', 'nombre email')
      .populate('items.producto', 'nombre precio')
      .sort({ createdAt: -1 });

    res.json(pedidos);
  } catch (error) {
    console.error('Error al obtener pedidos:', error);
    res.status(500).json({ 
      mensaje: 'Error al obtener pedidos',
      error: error.message 
    });
  }
});

// @route   PUT /api/pedidos/:id/estado
// @desc    Actualizar estado del pedido (solo admin)
// @access  Private/Admin
router.put('/:id/estado', protegerRuta, esAdmin, async (req, res) => {
  try {
    const { estado } = req.body;

    const pedido = await Order.findById(req.params.id);

    if (!pedido) {
      return res.status(404).json({ mensaje: 'Pedido no encontrado' });
    }

    pedido.estado = estado;
    const pedidoActualizado = await pedido.save();

    res.json(pedidoActualizado);
  } catch (error) {
    console.error('Error al actualizar estado:', error);
    res.status(500).json({ 
      mensaje: 'Error al actualizar estado del pedido',
      error: error.message 
    });
  }
});

module.exports = router;
