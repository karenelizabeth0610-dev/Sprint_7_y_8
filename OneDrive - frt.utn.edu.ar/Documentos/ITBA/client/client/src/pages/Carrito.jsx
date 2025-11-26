import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import useCarrito from '../hooks/useCarrito';
import useAuth from '../hooks/useAuth';
import './Carrito.css';

const Carrito = () => {
  const { 
    carrito, 
    eliminarDelCarrito, 
    actualizarCantidad, 
    calcularTotal, 
    cantidadTotal,
    vaciarCarrito 
  } = useCarrito();
  
  const { isAuthenticated, token, usuario } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState({ tipo: '', texto: '' });

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const handleFinalizarCompra = async () => {
    if (!isAuthenticated) {
      setMensaje({ 
        tipo: 'error', 
        texto: 'Debes iniciar sesión para finalizar la compra' 
      });
      return;
    }

    setLoading(true);
    setMensaje({ tipo: '', texto: '' });

    try {
      const items = carrito.map(item => ({
        producto: item._id,
        nombre: item.nombre,
        precio: item.precio,
        cantidad: item.cantidad,
        subtotal: item.precio * item.cantidad
      }));

      const pedidoData = {
        items,
        total: calcularTotal(),
        direccionEnvio: usuario.direccion,
        notas: ''
      };

      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      await axios.post(`${API_URL}/api/pedidos`, pedidoData, config);

      vaciarCarrito();
      navigate('/mis-pedidos');
    } catch (error) {
      console.error('Error al crear pedido:', error);
      setMensaje({ 
        tipo: 'error', 
        texto: error.response?.data?.mensaje || 'Error al procesar el pedido' 
      });
    } finally {
      setLoading(false);
    }
  };

  if (carrito.length === 0) {
    return (
      <div className="carrito-container">
        <div className="carrito-vacio">
          <h1>Tu carrito está vacío</h1>
          <p>Agrega productos para comenzar tu compra</p>
          <Link to="/productos" className="btn-seguir-comprando">
            Ver Productos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="carrito-container">
      <h1>Carrito de Compras</h1>

      {mensaje.texto && (
        <div className={`mensaje-carrito ${mensaje.tipo}`}>
          {mensaje.texto}
        </div>
      )}

      <div className="carrito-contenido">
        <div className="carrito-items">
          {carrito.map((item) => (
            <div key={item._id} className="carrito-item">
              {item.imagenUrl && (
                <img 
                  src={item.imagenUrl} 
                  alt={item.nombre} 
                  className="item-imagen"
                />
              )}
              
              <div className="item-detalles">
                <h3 className="item-nombre">{item.nombre}</h3>
                <p className="item-precio">${item.precio.toLocaleString('es-AR')}</p>
                
                <div className="item-controles">
                  <div className="cantidad-control">
                    <button 
                      onClick={() => actualizarCantidad(item._id, item.cantidad - 1)}
                      aria-label="Disminuir cantidad"
                    >
                      −
                    </button>
                    <span>{item.cantidad}</span>
                    <button 
                      onClick={() => actualizarCantidad(item._id, item.cantidad + 1)}
                      aria-label="Aumentar cantidad"
                    >
                      +
                    </button>
                  </div>
                  
                  <button 
                    className="btn-eliminar"
                    onClick={() => eliminarDelCarrito(item._id)}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="carrito-resumen">
          <h2>Resumen del Pedido</h2>
          
          <div className="resumen-linea">
            <span>Productos ({cantidadTotal()})</span>
            <span>${calcularTotal().toLocaleString('es-AR')}</span>
          </div>
          
          <div className="resumen-linea">
            <span>Envío</span>
            <span>A calcular</span>
          </div>
          
          <div className="resumen-total">
            <span>Total</span>
            <span>${calcularTotal().toLocaleString('es-AR')}</span>
          </div>

          {isAuthenticated ? (
            <button 
              className="btn-finalizar"
              onClick={handleFinalizarCompra}
              disabled={loading}
            >
              {loading ? 'Procesando...' : 'Finalizar Compra'}
            </button>
          ) : (
            <div className="mensaje-login">
              <Link to="/login">Inicia sesión</Link> para finalizar tu compra
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Carrito;
