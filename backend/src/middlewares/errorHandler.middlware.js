const { ENV } = require("../configs/env");

// Global error handler middleware
const globalErrorHandler = (err, _, res, _) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  // Differentiate error responses based on environment
  if (ENV.NODE_ENV === "development") {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
      stack: err.stack,
      error: err,
    });
  } else {
    // In production, only show operational errors to the client
    if (err.isOperational) {
      res.status(err.statusCode).json({
        status: err.status,
        message: err.message,
      });
    } else {
      // Send a generic message for programming or unknown errors
      res.status(500).json({
        status: "error",
        message: "Something went very wrong!",
      });
    }
  }
};

module.exports = { globalErrorHandler };
