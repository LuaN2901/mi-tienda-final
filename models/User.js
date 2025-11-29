const db = require('../config/db');
const bcrypt = require('bcryptjs');

class User {
    // Crear un nuevo usuario (Registro)
    static async create(name, email, password) {
        // Encriptar contraseña
        const hashedPassword = await bcrypt.hash(password, 10);
        // Insertar en BD
        const [result] = await db.query(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [name, email, hashedPassword]
        );
        return result.insertId;
    }

    // Buscar usuario por Email (Login)
    static async findByEmail(email) {
        const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0];
    }

    // Verificar contraseña (Login)
    static async verifyPassword(inputPassword, storedPassword) {
        return await bcrypt.compare(inputPassword, storedPassword);
    }
}

module.exports = User;