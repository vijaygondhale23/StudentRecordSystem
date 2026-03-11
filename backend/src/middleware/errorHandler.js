const errorHandler = (err, req, res, next) => {
    let error = { ...err };
    error.message = err.message;

    // Detailed logging for debugging "next is not a function" or other oddities
    console.error('SERVER_ERROR_CAUGHT:');
    console.error({
        message: err.message,
        stack: err.stack,
        name: err.name,
        code: err.code
    });

    // Mongoose bad ObjectId
    if (err.name === 'CastError') {
        return res.status(404).json({ success: false, error: `Resource not found with id of ${err.value}` });
    }

    // Mongoose duplicate key
    if (err.code === 11000) {
        return res.status(400).json({ success: false, error: 'Duplicate field value entered' });
    }

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        const message = Object.values(err.errors).map((val) => val.message);
        return res.status(400).json({ success: false, error: message });
    }

    res.status(err.statusCode || 500).json({
        success: false,
        error: err.message || 'Server Error',
    });
};

module.exports = errorHandler;
