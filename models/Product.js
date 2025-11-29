const db = require('../config/db');

class Product {
    // Obtener todos los productos
    static async getAll() {
        const [rows] = await db.query('SELECT * FROM products');
        return rows;
    }

    // Obtener un producto por ID (lo usaremos para el carrito después)
    static async getById(id) {
        const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
        return rows[0];
    }
}

module.exports = Product;