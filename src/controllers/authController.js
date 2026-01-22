const pool = require('../config/database');
const jwt = require('jsonwebtoken');

// =======================
// LOGIN
// =======================
const login = async (req, res) => {
  try {
    const { usuario, contraseña } = req.body;

    if (!usuario || !contraseña) {
      return res.status(400).json({
        success: false,
        message: 'Usuario y contraseña son requeridos'
      });
    }

    const result = await pool.query(
      `SELECT id, usuario, perfil
       FROM usuarios
       WHERE usuario = $1
       AND contraseña = $2`,
      [usuario, contraseña]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales incorrectas'
      });
    }

    const user = result.rows[0];

    const token = jwt.sign(
      {
        id: user.id,
        usuario: user.usuario,
        perfil: user.perfil
      },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    return res.json({
      success: true,
      token,
      user: {
        id: user.id,
        usuario: user.usuario,
        perfil: user.perfil
      }
    });

  } catch (error) {
    console.error('Error en login:', error);
    return res.status(500).json({
      success: false,
      message: 'Error interno en login'
    });
  }
};

// =======================
// VERIFY TOKEN
// =======================
const verifyToken = (req, res) => {
  return res.json({
    success: true,
    user: req.user
  });
};

// =======================
// LOGOUT
// =======================
const logout = (req, res) => {
  return res.json({
    success: true,
    message: 'Logout exitoso'
  });
};

module.exports = {
  login,
  verifyToken,
  logout
};
