// Global error handler
const errorMiddleware = (err, req, res, next) => {
    console.error("Error:", err.stack);

    // Mongoose validation error
    if (err.name === "ValidationError") {
        return res.status(400).json({
            message: "Validation Error",
            errors: Object.values(err.errors).map(e => e.message)
        });
    }

    // Mongoose duplicate key error
    if (err.code === 11000) {
        const field = Object.keys(err.keyPattern)[0];
        return res.status(400).json({
            message: `${field} already exists. Please use a different ${field}.`
        });
    }

    // Mongoose cast error (invalid ID)
    if (err.name === "CastError") {
        return res.status(400).json({
            message: "Invalid ID format"
        });
    }

    // JWT error
    if (err.name === "JsonWebTokenError") {
        return res.status(401).json({
            message: "Invalid token"
        });
    }

    // Default error
    res.status(err.status || 500).json({
        message: err.message || "Something went wrong!",
        ...(process.env.NODE_ENV === "development" && { stack: err.stack })
    });
};

// 404 Not Found middleware
const notFoundMiddleware = (req, res) => {
    res.status(404).json({
        message: `Route not found: ${req.originalUrl}`
    });
};

module.exports = {
    errorMiddleware,
    notFoundMiddleware
};