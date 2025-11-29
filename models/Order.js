const db = require('../config/db');

class Order {
    // 1. Crear la orden (Cabecera)
    static async create(userId, total) {
        const [result] = await db.query(
            'INSERT INTO orders (user_id, total) VALUES (?, ?)',
            [userId, total]
        );
        return result.insertId; // Retorna el ID de la nueva orden
    }

    // 2. Guardar los detalles (Productos de la orden)
    static async createDetail(orderId, productId, quantity, price) {
        await db.query(
            'INSERT INTO order_details (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
            [orderId, productId, quantity, price]
        );
    }

    // 3. Obtener compras de un usuario (Para el historial)
    static async getByUserId(userId) {
        const [rows] = await db.query(
            'SELECT * FROM orders WHERE user_id = ? ORDER BY date DESC',
            [userId]
        );
        return rows;
    }

    // 4. Obtener una orden específica con sus productos (Para el PDF)
    static async getOrderWithDetails(orderId) {
        // Obtenemos la cabecera
        const [orderRows] = await db.query('SELECT * FROM orders WHERE id = ?', [orderId]);
        
        // Obtenemos los productos
        const [detailRows] = await db.query(
            `SELECT d.*, p.name 
             FROM order_details d 
             JOIN products p ON d.product_id = p.id 
             WHERE d.order_id = ?`, 
            [orderId]
        );

        return { order: orderRows[0], items: detailRows };
    }
}

module.exports = Order;