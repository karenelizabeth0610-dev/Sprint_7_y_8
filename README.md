# 🪑 Mueblería Hermanos Jota - E-commerce Full Stack

E-commerce completo de muebles sustentables desarrollado con el stack MERN (MongoDB, Express, React, Node.js). Proyecto final del bootcamp NEXUS con autenticación JWT, carrito de compras y sistema de pedidos.

## 🌐 Enlaces de Despliegue

- **Frontend:** [https://kioskito.click/MuebleriaJota](https://kioskito.click/MuebleriaJota)
- **Backend API:** [https://muebleria-jota-odv6.onrender.com](https://muebleria-jota-odv6.onrender.com)
- **Base de Datos:** MongoDB Atlas

## ✨ Características Principales

### 🔐 Autenticación y Seguridad
- Sistema completo de registro y login
- Contraseñas hasheadas con bcrypt (10 salt rounds)
- Autenticación con JSON Web Tokens (JWT)
- Rutas protegidas en frontend y backend
- Persistencia de sesión con localStorage
- Middleware de autorización

### 🛒 Carrito de Compras
- Gestión de estado global con Context API
- Agregar productos desde catálogo o detalle
- Control de cantidad y stock
- Persistencia en localStorage
- Cálculo automático de totales
- Badge con contador en el header

### 📦 Sistema de Pedidos
- Creación de pedidos protegida (requiere login)
- Asociación automática con usuario autenticado
- Historial completo de pedidos
- Estados de seguimiento (pendiente, procesando, enviado, entregado, cancelado)
- Visualización detallada de cada pedido

### 👤 Gestión de Usuario
- Perfil de usuario editable
- Dirección de envío
- Visualización de pedidos históricos
- Logout con limpieza de sesión

### 🎨 Interfaz de Usuario
- Diseño responsive (mobile-first)
- Animaciones con Framer Motion
- Paleta de colores tierra/natural
- UI condicional según estado de autenticación
- Feedback visual en todas las acciones
- Iconos con Lucide React

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 18** - Biblioteca de UI
- **Vite** - Build tool y dev server
- **React Router DOM** - Navegación
- **Axios** - Cliente HTTP
- **Framer Motion** - Animaciones
- **Lucide React** - Iconos
- **Context API** - Gestión de estado global

### Backend
- **Node.js** - Runtime de JavaScript
- **Express** - Framework web
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **bcryptjs** - Hash de contraseñas
- **jsonwebtoken** - Autenticación JWT
- **cors** - Configuración de CORS
- **dotenv** - Variables de entorno

### Despliegue
- **Frontend:** Hostinger
- **Backend:** Render
- **Base de Datos:** MongoDB Atlas

## 📁 Estructura del Proyecto

```
muebleria-jota/
├── backend/
│   ├── models/
│   │   ├── User.js          # Modelo de usuario con bcrypt
│   │   ├── Order.js         # Modelo de pedidos
│   │   └── Product.js       # Modelo de productos
│   ├── routes/
│   │   ├── authRoutes.js    # Rutas de autenticación
│   │   ├── orderRoutes.js   # Rutas de pedidos
│   │   └── productRoutes.js # Rutas de productos
│   ├── middleware/
│   │   └── auth.js          # Middleware de autenticación
│   ├── server.js            # Configuración del servidor
│   └── .env                 # Variables de entorno
│
├── client/
│   ├── src/
│   │   ├── context/
│   │   │   ├── AuthContext.jsx    # Context de autenticación
│   │   │   └── CarritoContext.jsx # Context del carrito
│   │   ├── hooks/
│   │   │   ├── useAuth.js         # Hook de autenticación
│   │   │   └── useCarrito.js      # Hook del carrito
│   │   ├── components/
│   │   │   ├── Header.jsx         # Navegación con UI condicional
│   │   │   └── ProtectedRoute.jsx # Componente de rutas protegidas
│   │   ├── pages/
│   │   │   ├── Home.jsx           # Página de inicio
│   │   │   ├── Productos.jsx      # Catálogo de productos
│   │   │   ├── ProductoDetalle.jsx # Detalle del producto
│   │   │   ├── Carrito.jsx        # Carrito de compras
│   │   │   ├── Login.jsx          # Inicio de sesión
│   │   │   ├── Registro.jsx       # Registro de usuario
│   │   │   ├── Perfil.jsx         # Perfil del usuario (protegida)
│   │   │   └── MisPedidos.jsx     # Historial de pedidos (protegida)
│   │   ├── config/
│   │   │   └── api.js             # Configuración de API
│   │   ├── App.jsx                # Componente principal
│   │   └── main.jsx               # Punto de entrada
│   ├── .env.production            # Variables de entorno de producción
│   └── .htaccess                  # Configuración para React Router
│
└── README.md
```

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js (v14 o superior)
- MongoDB (local o Atlas)
- npm o yarn

### 1. Clonar el Repositorio
```bash
git clone https://github.com/tu-usuario/muebleria-jota.git
cd muebleria-jota
```

### 2. Configurar Backend

```bash
cd backend
npm install
```

Crear archivo `.env` en la carpeta `backend`:
```env
MONGODB_URI=tu_uri_de_mongodb
JWT_SECRET=tu_secreto_jwt_super_seguro
PORT=5000
NODE_ENV=development
```

Iniciar servidor:
```bash
npm run dev
```

### 3. Configurar Frontend

```bash
cd client
npm install
```

Crear archivo `.env` en la carpeta `client`:
```env
VITE_API_URL=http://localhost:5000
```

Iniciar aplicación:
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 📡 API Endpoints

### Autenticación
- `POST /api/auth/registro` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/perfil` - Obtener perfil (protegida)
- `PUT /api/auth/perfil` - Actualizar perfil (protegida)

### Productos
- `GET /api/productos` - Obtener todos los productos
- `GET /api/productos/:id` - Obtener producto por ID
- `POST /api/productos` - Crear producto (admin)
- `PUT /api/productos/:id` - Actualizar producto (admin)
- `DELETE /api/productos/:id` - Eliminar producto (admin)

### Pedidos
- `POST /api/pedidos` - Crear pedido (protegida)
- `GET /api/pedidos/mis-pedidos` - Obtener pedidos del usuario (protegida)
- `GET /api/pedidos/:id` - Obtener pedido específico (protegida)
- `GET /api/pedidos` - Obtener todos los pedidos (admin)
- `PUT /api/pedidos/:id/estado` - Actualizar estado (admin)

## 🔒 Seguridad

- Contraseñas hasheadas con bcrypt (10 salt rounds)
- Tokens JWT con expiración de 30 días
- Middleware de autenticación en rutas protegidas
- Validación de datos en frontend y backend
- CORS configurado para dominios específicos
- Variables de entorno para datos sensibles
- Campo password con `select: false` por defecto

## 🎨 Paleta de Colores

```css
--siena-tostado: #A0522D    /* Marrón principal */
--vara-de-oro: #D4A437      /* Dorado */
--verde-salvia: #87A96B     /* Verde */
--rosa-polvoriento: #C47A6D /* Rosa */
--crema: #F5E6D3            /* Crema */
```

## 📱 Responsive Design

La aplicación está optimizada para:
- 📱 Móviles (320px - 768px)
- 💻 Tablets (768px - 1024px)
- 🖥️ Desktop (1024px+)

## 🧪 Testing

### Flujo de Usuario Completo
1. Registro de nuevo usuario
2. Login con credenciales
3. Navegación con sesión activa
4. Agregar productos al carrito
5. Finalizar compra (requiere login)
6. Ver pedidos en "Mis Pedidos"
7. Actualizar perfil
8. Logout

### Pruebas de Seguridad
- Acceso a rutas protegidas sin login → Redirección
- Token inválido → Limpieza automática
- Contraseña incorrecta → Mensaje de error
- Email duplicado → Validación

## 📝 Variables de Entorno

### Backend (Render)
```env
MONGODB_URI=mongodb+srv://...
JWT_SECRET=tu_secreto_super_seguro
NODE_ENV=production
PORT=5000
```

### Frontend (Hostinger)
```env
VITE_API_URL=https://muebleria-jota-odv6.onrender.com
```

## 🚀 Despliegue

### Backend en Render
1. Crear cuenta en Render
2. Conectar repositorio de GitHub
3. Configurar variables de entorno
4. Desplegar servicio web

### Frontend en Hostinger
1. Build de producción: `npm run build`
2. Subir carpeta `dist` vía FTP
3. Configurar `.htaccess` para React Router
4. Verificar URL del backend en `.env.production`

### Base de Datos en MongoDB Atlas
1. Crear cluster gratuito
2. Configurar usuario y contraseña
3. Whitelist de IPs
4. Obtener URI de conexión

## 👥 Autor

**Proyecto Final - Bootcamp NEXUS**

## 📄 Licencia

Este proyecto es parte de un bootcamp educativo.

## 🙏 Agradecimientos

- NEXUS Bootcamp por la formación
- Comunidad de desarrolladores
- Recursos de documentación de MERN stack

---

**Desarrollado con ❤️ usando el stack MERN**
