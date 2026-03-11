require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./src/models/Admin.model');
const bcrypt = require('bcryptjs');

const check = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const admin = await Admin.findOne({ email: 'admin@srs.com' }).select('+password');
        if (!admin) {
            console.log('Admin user NOT found');
        } else {
            console.log('Admin user found');
            const isMatch = await bcrypt.compare('Password@123', admin.password);
            console.log('Password match:', isMatch);
        }
    } catch (err) {
        console.error(err);
    } finally {
        mongoose.disconnect();
    }
};

check();
