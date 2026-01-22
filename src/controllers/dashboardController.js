const pool = require('../config/database');

// OBTENER DASHBOARDS SEGÚN PERFIL DEL USUARIO
const getDashboardsByProfile = async (req, res) => {
  try {
    const { perfil } = req.user; // Viene del middleware de autenticación

    // Consultar dashboards permitidos para este perfil
    const result = await pool.query(
      'SELECT * FROM dashboards_perfiles WHERE perfil = $1 AND activo = true ORDER BY orden ASC',
      [perfil]
    );

    if (result.rows.length === 0) {
      return res.json({
        success: true,
        message: 'No hay dashboards asignados a tu perfil',
        dashboards: []
      });
    }

    res.json({
      success: true,
      dashboards: result.rows
    });

  } catch (error) {
    console.error('Error al obtener dashboards:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error al obtener dashboards' 
    });
  }
};

// OBTENER TODOS LOS DASHBOARDS (solo para admin)
const getAllDashboards = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM dashboards_perfiles ORDER BY perfil, orden ASC'
    );

    res.json({
      success: true,
      dashboards: result.rows
    });

  } catch (error) {
    console.error('Error al obtener todos los dashboards:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error al obtener dashboards' 
    });
  }
};

module.exports = {
  getDashboardsByProfile,
  getAllDashboards
};