# 🪑 Mueblería Hermanos Jota - E-commerce Full Stack

E-commerce completo desarrollado con el stack MERN (MongoDB, Express, React, Node.js) para la venta de muebles. Incluye sistema de autenticación, gestión de carrito de compras, procesamiento de pedidos y panel de administración.

## 🚀 Demo en Vivo

- **Frontend**: https://kioskito.click/MuebleriaJota
- **Backend API**: [Desplegado en Render]

## ✨ Características Principales

### Autenticación y Seguridad
- ✅ Registro e inicio de sesión de usuarios
- ✅ Contraseñas hasheadas con bcrypt
- ✅ Autenticación con JSON Web Tokens (JWT)
- ✅ Rutas protegidas en frontend y backend
- ✅ Persistencia de sesión

### Gestión de Productos
- ✅ Catálogo completo de productos
- ✅ Detalles de productos con especificaciones
- ✅ Búsqueda y filtrado
- ✅ Panel de administración para crear productos

### Carrito de Compras
- ✅ Agregar/eliminar productos
- ✅ Actualizar cantidades
- ✅ Persistencia en localStorage
- ✅ Gestión de estado global con Context API

### Sistema de Pedidos
- ✅ Creación de pedidos autenticados
- ✅ Historial de pedidos del usuario
- ✅ Estados de pedido (pendiente, procesando, enviado, entregado)
- ✅ Asociación de pedidos con usuarios

### Perfil de Usuario
- ✅ Visualización y edición de datos personales
- ✅ Gestión de dirección de envío
- ✅ Historial de compras

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **bcryptjs** - Hash de contraseñas
- **jsonwebtoken** - Autenticación JWT
- **dotenv** - Variables de entorno
- **cors** - Manejo de CORS

### Frontend
- **React** - Librería UI
- **React Router** - Navegación
- **Context API** - Gestión de estado global
- **Axios** - Cliente HTTP
- **Framer Motion** - Animaciones
- **Lucide React** - Iconos
- **Vite** - Build tool

## 📦 Instalación y Configuración

### Prerrequisitos
- Node.js (v14 o superior)
- MongoDB Atlas (cuenta gratuita)
- npm o yarn

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/muebleria-jota.git
cd muebleria-jota
```

### 2. Configurar Backend

```bash
cd backend
npm install
```

Crear archivo `.env` en la carpeta backend:
```env
MONGODB_URI=tu_uri_de_mongodb_atlas
PORT=5000
JWT_SECRET=tu_secreto_jwt_super_seguro
```

Iniciar servidor de desarrollo:
```bash
npm run dev
```

### 3. Configurar Frontend

```bash
cd client
npm install
```

Crear archivo `.env` en la carpeta client:
```env
VITE_API_URL=http://localhost:5000
```

Iniciar aplicación:
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🌐 Despliegue

### Backend en Render

1. Crear cuenta en [Render](https://render.com)
2. Crear nuevo Web Service
3. Conectar repositorio de GitHub
4. Configurar:
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && npm start`
   - **Root Directory**: `/`
5. Agregar variables de entorno:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `PORT` (Render lo asigna automáticamente)

### Frontend en Hostinger

1. Generar build de producción:
   ```bash
   cd client
   npm run build
   ```
2. Subir archivos de `client/dist/` a Hostinger
3. Ubicación: `public_html/MuebleriaJota/`
4. Crear archivo `.htaccess` para React Router
5. Ver `HOSTINGER_DEPLOYMENT.md` para detalles completos

### Base de Datos en MongoDB Atlas

1. Crear cuenta en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crear cluster gratuito
3. Configurar acceso de red (permitir acceso desde cualquier IP: 0.0.0.0/0)
4. Crear usuario de base de datos
5. Obtener connection string y agregarlo a las variables de entorno

## 📁 Estructura del Proyecto

```
muebleria-jota/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   └── orderRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CarritoContext.jsx
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   └── useCarrito.js
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Productos.jsx
│   │   │   ├── ProductoDetalle.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Registro.jsx
│   │   │   ├── Perfil.jsx
│   │   │   ├── MisPedidos.jsx
│   │   │   ├── Carrito.jsx
│   │   │   └── Contacto.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🔐 API Endpoints

### Autenticación
- `POST /api/auth/registro` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/perfil` - Obtener perfil (protegido)
- `PUT /api/auth/perfil` - Actualizar perfil (protegido)

### Productos
- `GET /api/productos` - Obtener todos los productos
- `GET /api/productos/:id` - Obtener producto por ID
- `POST /api/productos` - Crear producto (admin)
- `PUT /api/productos/:id` - Actualizar producto (admin)
- `DELETE /api/productos/:id` - Eliminar producto (admin)

### Pedidos
- `POST /api/pedidos` - Crear pedido (protegido)
- `GET /api/pedidos/mis-pedidos` - Obtener pedidos del usuario (protegido)
- `GET /api/pedidos/:id` - Obtener pedido específico (protegido)
- `GET /api/pedidos` - Obtener todos los pedidos (admin)
- `PUT /api/pedidos/:id/estado` - Actualizar estado (admin)

## 👥 Roles de Usuario

### Cliente
- Navegar productos
- Agregar al carrito
- Realizar pedidos
- Ver historial de pedidos
- Gestionar perfil

### Administrador
- Todas las funciones de cliente
- Crear/editar/eliminar productos
- Ver todos los pedidos
- Actualizar estado de pedidos

## 🔒 Seguridad

- Contraseñas hasheadas con bcrypt (10 salt rounds)
- Tokens JWT con expiración de 30 días
- Middleware de autenticación en rutas protegidas
- Validación de datos en backend
- Variables de entorno para información sensible
- CORS configurado correctamente

## 🎨 Características de UX/UI

- Diseño responsive (mobile-first)
- Animaciones suaves con Framer Motion
- Feedback visual en todas las acciones
- Carga optimizada de imágenes
- Navegación intuitiva
- Estados de carga y error

## 📝 Próximas Mejoras

- [ ] Pasarela de pago (Mercado Pago/Stripe)
- [ ] Sistema de reviews y calificaciones
- [ ] Wishlist/Lista de deseos
- [ ] Notificaciones por email
- [ ] Chat de soporte
- [ ] Búsqueda avanzada con filtros
- [ ] Recomendaciones de productos
- [ ] Panel de analytics para admin

## 👨‍💻 Autor

**Hermanos Jota Team**

## 📄 Licencia

Este proyecto es parte del Sprint 8 del programa NEXUS y está desarrollado con fines educativos.

---

⭐ Si te gustó este proyecto, no olvides darle una estrella en GitHub!
