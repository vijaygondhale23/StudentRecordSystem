require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin.model');
const connectDB = require('../config/db');

// Connect to DB
connectDB();

const importData = async () => {
    try {
        // Check if admin already exists
        const adminExists = await Admin.findOne({ email: 'admin@srs.com' });
        if (!adminExists) {
            await Admin.create({
                name: 'Super Admin',
                email: 'admin@srs.com',
                phone: '9876543210',
                designation: 'System Administrator',
                password: 'Password@123',
            });
            console.log('Admin user seeded (admin@srs.com / Password@123)');
        } else {
            console.log('Admin user already exists');
        }
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

const deleteData = async () => {
    try {
        await Admin.deleteMany();
        console.log('Data Destroyed...');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    deleteData();
} else {
    importData();
}
