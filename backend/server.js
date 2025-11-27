require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

// CORS configurado para permitir todos los orígenes (desarrollo)
app.use(cors({
  origin: '*',
  methods: 'GET,POST,PUT,DELETE,PATCH',
  credentials: true
}));
app.use(express.json());

// Rutas
app.use('/api/productos', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/pedidos', orderRoutes);

app.get('/', (req, res) => {
  res.json({ 
    message: 'API de Mueblería Jota',
    version: '1.0.0',
    endpoints: {
      productos: '/api/productos',
      auth: '/api/auth',
      pedidos: '/api/pedidos'
    }
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
