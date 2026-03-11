const jwt = require('jsonwebtoken');

// Generate Token
const generateToken = (id, email) => {
    return jwt.sign({ id, email }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE || '24h',
    });
};

module.exports = { generateToken };
