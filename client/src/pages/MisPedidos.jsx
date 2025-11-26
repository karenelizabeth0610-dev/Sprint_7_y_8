import { useState, useEffect } from 'react';
import axios from 'axios';
import useAuth from '../hooks/useAuth';
import './MisPedidos.css';

const MisPedidos = () => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { token } = useAuth();

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  useEffect(() => {
    const obtenerPedidos = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        };

        const { data } = await axios.get(`${API_URL}/api/pedidos/mis-pedidos`, config);
        setPedidos(data);
      } catch (error) {
        console.error('Error al obtener pedidos:', error);
        setError('Error al cargar tus pedidos');
      } finally {
        setLoading(false);
      }
    };

    obtenerPedidos();
  }, [token]);

  const estadoColor = (estado) => {
    const colores = {
      pendiente: '#f39c12',
      procesando: '#3498db',
      enviado: '#9b59b6',
      entregado: '#27ae60',
      cancelado: '#e74c3c'
    };
    return colores[estado] || '#95a5a6';
  };

  if (loading) {
    return (
      <div className="pedidos-container">
        <p>Cargando pedidos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pedidos-container">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="pedidos-container">
      <h1>Mis Pedidos</h1>

      {pedidos.length === 0 ? (
        <div className="sin-pedidos">
          <p>Aún no has realizado ningún pedido</p>
        </div>
      ) : (
        <div className="pedidos-lista">
          {pedidos.map((pedido) => (
            <div key={pedido._id} className="pedido-card">
              <div className="pedido-header">
                <div>
                  <h3>Pedido #{pedido._id.slice(-8)}</h3>
                  <p className="pedido-fecha">
                    {new Date(pedido.createdAt).toLocaleDateString('es-AR', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
                <span 
                  className="pedido-estado"
                  style={{ backgroundColor: estadoColor(pedido.estado) }}
                >
                  {pedido.estado.charAt(0).toUpperCase() + pedido.estado.slice(1)}
                </span>
              </div>

              <div className="pedido-items">
                {pedido.items.map((item, index) => (
                  <div key={index} className="pedido-item">
                    {item.producto?.imagenUrl && (
                      <img src={item.producto.imagenUrl} alt={item.nombre} />
                    )}
                    <div className="item-info">
                      <p className="item-nombre">{item.nombre}</p>
                      <p className="item-detalle">
                        Cantidad: {item.cantidad} × ${item.precio?.toLocaleString('es-AR')}
                      </p>
                    </div>
                    <p className="item-subtotal">
                      ${item.subtotal?.toLocaleString('es-AR')}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pedido-footer">
                <p className="pedido-total">
                  <strong>Total:</strong> ${pedido.total.toLocaleString('es-AR')}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MisPedidos;
