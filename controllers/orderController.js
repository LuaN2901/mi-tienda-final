const Order = require('../models/Order');
const generatePDF = require('../utils/pdfGenerator');

// 1. Procesar la compra (Checkout)
exports.checkout = async (req, res) => {
    // Verificaciones de seguridad
    if (!req.session.user) return res.redirect('/login');
    const cart = req.session.cart;
    if (!cart || cart.length === 0) return res.redirect('/cart');

    try {
        // Calcular total
        let total = 0;
        cart.forEach(item => total += item.price * item.quantity);

        // A) Guardar Orden en BD
        const orderId = await Order.create(req.session.user.id, total);

        // B) Guardar Detalles en BD
        for (const item of cart) {
            await Order.createDetail(orderId, item.id, item.quantity, item.price);
        }

        // C) Vaciar Carrito
        req.session.cart = [];

        // D) Redirigir al historial
        res.redirect('/history');

    } catch (error) {
        console.log(error);
        res.send("Error al procesar la compra");
    }
};

// 2. Ver Historial
exports.viewHistory = async (req, res) => {
    if (!req.session.user) return res.redirect('/login');

    try {
        const orders = await Order.getByUserId(req.session.user.id);
        res.render('history', { orders, pageTitle: 'Mis Compras' });
    } catch (error) {
        console.log(error);
        res.redirect('/');
    }
};

// 3. Descargar PDF
exports.downloadTicket = async (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    
    try {
        const { order, items } = await Order.getOrderWithDetails(req.params.id);
        
        // Verificar que la orden pertenezca al usuario logueado (Seguridad básica)
        if(order.user_id !== req.session.user.id){
            return res.status(403).send("No tienes permiso para ver este ticket");
        }

        // Generar PDF
        generatePDF(order, items, res);

    } catch (error) {
        console.log(error);
        res.redirect('/history');
    }
};