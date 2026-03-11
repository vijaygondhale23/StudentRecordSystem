const Admin = require('../models/Admin.model');
const { generateToken } = require('../utils/jwt.util');

class AuthProvider {
    static async login(email, password) {
        if (!email || !password) {
            throw new Error('Please provide an email and password');
        }

        const admin = await Admin.findOne({ email }).select('+password');
        if (!admin) {
            throw new Error('Invalid credentials');
        }

        // Check account lockout
        if (admin.lockUntil && admin.lockUntil > Date.now()) {
            throw new Error(`Account locked. Try again after ${Math.ceil((admin.lockUntil - Date.now()) / 60000)} minutes.`);
        }

        // Check password
        const isMatch = await admin.matchPassword(password);
        if (!isMatch) {
            admin.loginAttempts += 1;

            // Lock after 5 attempts for 15 minutes
            if (admin.loginAttempts >= 5) {
                admin.lockUntil = Date.now() + 15 * 60 * 1000; // 15 mins
            }

            await admin.save({ validateBeforeSave: false });
            throw new Error('Invalid credentials');
        }

        // Reset login attempts on success
        admin.loginAttempts = 0;
        admin.lockUntil = undefined;
        await admin.save({ validateBeforeSave: false });

        // Generate Token
        const token = generateToken(admin._id, admin.email);

        return { admin, token };
    }

    static async getProfile(adminId) {
        const admin = await Admin.findById(adminId);
        if (!admin) {
            throw new Error('User not found');
        }
        return admin;
    }

    static async updateProfile(adminId, updateData) {
        const admin = await Admin.findByIdAndUpdate(adminId, updateData, {
            new: true,
            runValidators: true
        });
        return admin;
    }

    static async changePassword(adminId, currentPassword, newPassword) {
        const admin = await Admin.findById(adminId).select('+password');

        const isMatch = await admin.matchPassword(currentPassword);
        if (!isMatch) {
            throw new Error('Current password is incorrect');
        }

        admin.password = newPassword;
        await admin.save();

        // Return completely new token, potentially invalidating old if we had redis session store (but we use stateless JWT)
        const token = generateToken(admin._id, admin.email);
        return { token };
    }
}

module.exports = AuthProvider;
