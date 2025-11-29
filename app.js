const express = require('express');
const session = require('express-session');
const path = require('path');
const dotenv = require('dotenv');

// Cargar variables de entorno
dotenv.config();

const app = express();

// 1. Configuración de Archivos Estáticos (CSS, Imágenes, JS)
app.use(express.static(path.join(__dirname, 'public')));

// 2. Motor de Plantillas EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 3. Procesamiento de datos de formularios (req.body)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// 4. Configuración de Sesiones (Importante para el Carrito y Login)
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false, // No guardar sesión si no hay datos
    cookie: { secure: false } // 'true' solo si usas HTTPS
}));

// 5. Middleware Global (Para tener acceso al usuario en todas las vistas)
app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    res.locals.cart = req.session.cart || [];
    next();
});

// 6. Rutas (Las importaremos después, por ahora dejamos una prueba)
 const routes = require('./routes/router');
app.use('/', routes); 


// Ruta temporal de prueba para ver si el servidor arranca
app.get('/', (req, res) => {
    res.send('<h1>¡Servidor funcionando! Base de datos conectada.</h1>');
});

// 7. Iniciar Servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});