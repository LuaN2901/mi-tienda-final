const Product = require('../models/Product');

exports.renderHome = async (req, res) => {
    try {
        const products = await Product.getAll();
        // Renderiza la vista 'index' y le pasa la lista de productos
        res.render('index', { 
            products,
            pageTitle: 'Tienda Tech'
        });
    } catch (error) {
        console.log(error);
        res.status(500).send('Error al cargar los productos');
    }
};