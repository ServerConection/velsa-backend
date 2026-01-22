

const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const dashboardsController = require('../controllers/dashboardController');

// 👇 AQUÍ SE EJECUTA EL MIDDLEWARE
router.get(
  '/',
  authMiddleware,
  dashboardsController.getDashboardsByProfile
);

module.exports = router;
