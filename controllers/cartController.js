const Product = require('../models/Product');

// 1. Mostrar el Carrito
exports.viewCart = (req, res) => {
    let cart = req.session.cart || [];
    
    // Calcular total
    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
    });

    res.render('cart', { cart, total, pageTitle: 'Mi Carrito' });
};

// 2. Agregar al Carrito
exports.addToCart = async (req, res) => {
    const { productId, quantity } = req.body;
    const qty = parseInt(quantity);

    try {
        // Obtener info del producto de la BD
        const product = await Product.getById(productId);

        if (!product) {
            return res.redirect('/');
        }

        // Inicializar carrito si no existe
        if (!req.session.cart) {
            req.session.cart = [];
        }

        const cart = req.session.cart;
        
        // Verificar si el producto ya está en el carrito
        const existingProductIndex = cart.findIndex(item => item.id == productId);

        if (existingProductIndex > -1) {
            // Si ya existe, solo aumentamos la cantidad
            cart[existingProductIndex].quantity += qty;
        } else {
            // Si no existe, lo agregamos completo
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: qty
            });
        }

        res.redirect('/cart'); // Redirigir al carrito para ver el resultado
    } catch (error) {
        console.log(error);
        res.redirect('/');
    }
};

// 3. Actualizar Cantidad (Ajax o Form)
exports.updateCartItem = (req, res) => {
    const { id, action } = req.params; // action puede ser 'increase' o 'decrease'
    const cart = req.session.cart;

    const productIndex = cart.findIndex(item => item.id == id);

    if (productIndex > -1) {
        if (action === 'increase') {
            cart[productIndex].quantity++;
        } else if (action === 'decrease') {
            cart[productIndex].quantity--;
            // Si baja a 0, lo eliminamos
            if (cart[productIndex].quantity <= 0) {
                cart.splice(productIndex, 1);
            }
        }
    }

    res.redirect('/cart');
};

// 4. Eliminar Producto
exports.removeFromCart = (req, res) => {
    const { id } = req.params;
    const cart = req.session.cart;

    const productIndex = cart.findIndex(item => item.id == id);
    if (productIndex > -1) {
        cart.splice(productIndex, 1);
    }

    res.redirect('/cart');
};