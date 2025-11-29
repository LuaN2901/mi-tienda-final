const express = require('express');
const router = express.Router();
const pageController = require('../controllers/pageController');
const cartController = require('../controllers/cartController'); // <--- IMPORTANTE
const authController = require('../controllers/authController');
const orderController = require('../controllers/orderController');
// Rutas Públicas
router.get('/', pageController.renderHome);

// --- RUTAS DEL CARRITO ---
router.get('/cart', cartController.viewCart);
router.post('/add-to-cart', cartController.addToCart);
router.get('/cart/update/:id/:action', cartController.updateCartItem); // Para botones + y -
router.get('/cart/delete/:id', cartController.removeFromCart);         // Para botón eliminar

// Rutas Auth (Pendientes para el siguiente paso)
router.get('/login', (req, res) => res.render('login', { error: null }));
router.get('/register', (req, res) => res.render('register', { error: null }));

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/logout', authController.logout);

router.post('/checkout', orderController.checkout); // Botón "Finalizar Compra"
router.get('/history', orderController.viewHistory); // Ver lista de compras
router.get('/history/ticket/:id', orderController.downloadTicket); // Botón "PDF"

module.exports = router;