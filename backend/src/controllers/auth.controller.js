const AuthProvider = require('../providers/auth.provider');

// Send Response and Cookie
const sendTokenResponse = (admin, statusCode, res, token) => {
    const options = {
        expires: new Date(
            Date.now() + parseInt(process.env.JWT_EXPIRE || 24) * 60 * 60 * 1000
        ),
        httpOnly: true,
    };

    if (process.env.NODE_ENV === 'production') {
        options.secure = true;
    }

    res.status(statusCode).cookie('token', token, options).json({
        success: true,
        token,
        user: {
            id: admin._id,
            name: admin.name,
            email: admin.email,
            profilePhoto: admin.profilePhoto,
        },
    });
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log(`Login attempt for: ${email}`);
        if (!email || !password) {
            console.log('Missing email or password in request body');
        }
        const { admin, token } = await AuthProvider.login(email, password);
        sendTokenResponse(admin, 200, res, token);
    } catch (err) {
        console.error('Login error details:', err);
        res.status(401).json({ success: false, error: err.message });
    }
};

exports.logout = (req, res) => {
    res.cookie('token', 'none', {
        expires: new Date(Date.now() + 10 * 1000), // expire in 10s
        httpOnly: true,
    });

    res.status(200).json({
        success: true,
        data: {},
    });
};

exports.getMe = async (req, res) => {
    try {
        const admin = await AuthProvider.getProfile(req.admin._id);
        res.status(200).json({
            success: true,
            data: admin,
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

exports.changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const { token } = await AuthProvider.changePassword(req.admin._id, currentPassword, newPassword);

        // Invalidate old cookie, set new cookie securely
        res.cookie('token', token, {
            expires: new Date(
                Date.now() + parseInt(process.env.JWT_EXPIRE || 24) * 60 * 60 * 1000
            ),
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production'
        });

        res.status(200).json({ success: true, token, message: 'Password updated successfully' });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const allowedFields = ['name', 'phone', 'designation', 'profilePhoto'];
        const updateData = {};
        for (const key of allowedFields) {
            if (req.body[key] !== undefined) {
                updateData[key] = req.body[key];
            }
        }

        // Handle specific email change reqs later if needed
        if (req.body.email && req.body.currentPassword) {
            // Validate current password to change email
            // Needs implementation in Provider... skipping for simple profile update
        }

        const admin = await AuthProvider.updateProfile(req.admin._id, updateData);
        res.status(200).json({ success: true, data: admin });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
