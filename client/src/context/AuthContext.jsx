import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  // Verificar token al cargar la aplicación
  useEffect(() => {
    const verificarToken = async () => {
      const tokenGuardado = localStorage.getItem('token');
      
      if (tokenGuardado) {
        try {
          const config = {
            headers: {
              Authorization: `Bearer ${tokenGuardado}`
            }
          };

          const { data } = await axios.get(`${API_URL}/api/auth/perfil`, config);
          
          setUsuario(data);
          setToken(tokenGuardado);
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Token inválido:', error);
          localStorage.removeItem('token');
          setToken(null);
          setUsuario(null);
          setIsAuthenticated(false);
        }
      }
      
      setLoading(false);
    };

    verificarToken();
  }, []);

  // Registro
  const registro = async (datosUsuario) => {
    try {
      const { data } = await axios.post(`${API_URL}/api/auth/registro`, datosUsuario);
      
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUsuario(data);
      setIsAuthenticated(true);
      
      return { success: true, data };
    } catch (error) {
      const mensaje = error.response?.data?.mensaje || 'Error al registrar usuario';
      return { success: false, mensaje };
    }
  };

  // Login
  const login = async (email, password) => {
    try {
      const { data } = await axios.post(`${API_URL}/api/auth/login`, { email, password });
      
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setUsuario(data);
      setIsAuthenticated(true);
      
      return { success: true, data };
    } catch (error) {
      const mensaje = error.response?.data?.mensaje || 'Error al iniciar sesión';
      return { success: false, mensaje };
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUsuario(null);
    setIsAuthenticated(false);
  };

  // Actualizar perfil
  const actualizarPerfil = async (datosActualizados) => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      const { data } = await axios.put(`${API_URL}/api/auth/perfil`, datosActualizados, config);
      
      setUsuario(data);
      return { success: true, data };
    } catch (error) {
      const mensaje = error.response?.data?.mensaje || 'Error al actualizar perfil';
      return { success: false, mensaje };
    }
  };

  const value = {
    usuario,
    token,
    isAuthenticated,
    loading,
    registro,
    login,
    logout,
    actualizarPerfil
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
