const express = require('express');
const {
    login,
    logout,
    getMe,
    changePassword,
    updateProfile,
} = require('../controllers/auth.controller');

const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/login', login);
router.post('/logout', protect, logout);
router.get('/profile', protect, getMe);
router.put('/profile', protect, updateProfile);
router.post('/change-password', protect, changePassword);

module.exports = router;
