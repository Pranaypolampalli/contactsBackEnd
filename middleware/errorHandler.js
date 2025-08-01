const { constants } = require("../constants");

const errorHandler = (err, req, res, next) => {
    // Ensure statusCode is valid
    const statusCode = res.statusCode && res.statusCode >= 400 && res.statusCode < 600 ? res.statusCode : 500;

    // Send different responses based on the error type
    switch (statusCode) {
        case constants.VALIDATION:
            res.status(statusCode).json({
                title: "Validation Error",
                message: err.message,
                stackTrace: process.env.NODE_ENV === "production" ? null : err.stack,
            });
            break;

        case constants.NOT_FOUND:
            res.status(statusCode).json({
                title: "Not Found",
                message: err.message,
                stackTrace: process.env.NODE_ENV === "production" ? null : err.stack,
            });
            break;

        default:
            // Handle all other error types
            res.status(statusCode).json({
                title: "Server Error",
                message: err.message,
                stackTrace: process.env.NODE_ENV === "production" ? null : err.stack,
            });
            break;
    }
};

module.exports = errorHandler;
