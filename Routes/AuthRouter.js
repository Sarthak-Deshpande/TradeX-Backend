const express = require('express');
const router = express.Router();
const { signup, login } = require('../Controller/AuthController');

// Auth Routes
router.post('/signup', signup);
router.post('/login', login);

module.exports = router;