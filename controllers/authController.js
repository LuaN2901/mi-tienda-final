const User = require('../models/User');

// --- REGISTRO ---
exports.register = async (req, res) => {
    const { name, email, password } = req.body;

    // Validación básica
    if (!name || !email || !password) {
        return res.render('register', { error: 'Todos los campos son obligatorios' });
    }

    try {
        // Verificar si ya existe
        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            return res.render('register', { error: 'El correo ya está registrado' });
        }

        // Crear usuario
        await User.create(name, email, password);
        res.redirect('/login'); // Mandar al login tras registro exitoso
    } catch (error) {
        console.log(error);
        res.render('register', { error: 'Error al registrar usuario' });
    }
};

// --- LOGIN ---
exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findByEmail(email);

        if (!user) {
            return res.render('login', { error: 'Usuario no encontrado' });
        }

        const isMatch = await User.verifyPassword(password, user.password);

        if (!isMatch) {
            return res.render('login', { error: 'Contraseña incorrecta' });
        }

        // LOGIN EXITOSO: Guardar usuario en la sesión
        req.session.user = user;
        req.session.save(() => {
            res.redirect('/'); // Ir al inicio ya logueado
        });

    } catch (error) {
        console.log(error);
        res.render('login', { error: 'Error al iniciar sesión' });
    }
};

// --- LOGOUT ---
exports.logout = (req, res) => {
    req.session.destroy(() => {
        res.redirect('/');
    });
};