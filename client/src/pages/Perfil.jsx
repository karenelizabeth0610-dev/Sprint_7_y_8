import { useState, useEffect } from 'react';
import useAuth from '../hooks/useAuth';
import './Perfil.css';

const Perfil = () => {
  const { usuario, actualizarPerfil } = useAuth();
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    calle: '',
    ciudad: '',
    provincia: '',
    codigoPostal: ''
  });
  const [mensaje, setMensaje] = useState({ tipo: '', texto: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (usuario) {
      setFormData({
        nombre: usuario.nombre || '',
        telefono: usuario.telefono || '',
        calle: usuario.direccion?.calle || '',
        ciudad: usuario.direccion?.ciudad || '',
        provincia: usuario.direccion?.provincia || '',
        codigoPostal: usuario.direccion?.codigoPostal || ''
      });
    }
  }, [usuario]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMensaje({ tipo: '', texto: '' });

    const datosActualizados = {
      nombre: formData.nombre,
      telefono: formData.telefono,
      direccion: {
        calle: formData.calle,
        ciudad: formData.ciudad,
        provincia: formData.provincia,
        codigoPostal: formData.codigoPostal
      }
    };

    const result = await actualizarPerfil(datosActualizados);

    if (result.success) {
      setMensaje({ tipo: 'success', texto: 'Perfil actualizado correctamente' });
    } else {
      setMensaje({ tipo: 'error', texto: result.mensaje });
    }

    setLoading(false);
  };

  return (
    <div className="perfil-container">
      <div className="perfil-card">
        <h1>Mi Perfil</h1>
        
        <div className="perfil-info">
          <p><strong>Email:</strong> {usuario?.email}</p>
          <p><strong>Miembro desde:</strong> {new Date(usuario?.createdAt).toLocaleDateString('es-AR')}</p>
        </div>

        {mensaje.texto && (
          <div className={`mensaje ${mensaje.tipo}`}>
            {mensaje.texto}
          </div>
        )}

        <form onSubmit={handleSubmit} className="perfil-form">
          <h2>Información Personal</h2>
          
          <div className="form-group">
            <label htmlFor="nombre">Nombre Completo</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="telefono">Teléfono</label>
            <input
              type="tel"
              id="telefono"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
            />
          </div>

          <h2>Dirección de Envío</h2>

          <div className="form-group">
            <label htmlFor="calle">Calle y Número</label>
            <input
              type="text"
              id="calle"
              name="calle"
              value={formData.calle}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="ciudad">Ciudad</label>
              <input
                type="text"
                id="ciudad"
                name="ciudad"
                value={formData.ciudad}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="provincia">Provincia</label>
              <input
                type="text"
                id="provincia"
                name="provincia"
                value={formData.provincia}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="codigoPostal">Código Postal</label>
            <input
              type="text"
              id="codigoPostal"
              name="codigoPostal"
              value={formData.codigoPostal}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn-actualizar" disabled={loading}>
            {loading ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Perfil;
