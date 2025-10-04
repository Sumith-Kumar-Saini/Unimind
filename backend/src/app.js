const cookieParser = require("cookie-parser");
const express = require("express");
const cors = require("cors");
const { globalErrorHandler } = require("./middleware/errorHandler.middlware");
const { ENV } = require("./configs/env");

const app = express();

// main middlewares
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: ENV.FRONTEND_URL,
    credentials: true,
  })
);

// All Routers
const authRoute = require("./routers/auth.routes");
const chatRoute = require("./routers/chat.routes");
const uploadRoute = require("./routers/msg.routes");

// -- you need to add version to your routes for future upgrades
// available routes
app.use("/api/auth", authRoute); 
app.use("/api/chat", chatRoute);
app.use("/api/msg", uploadRoute);

// 404 not found resource
app.all("*path", (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// Global Error Handler
app.use(globalErrorHandler);

module.exports = app;
