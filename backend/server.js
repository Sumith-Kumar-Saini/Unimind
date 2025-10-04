const app = require("./src/app");
const { ENV } = require("./src/configs/env");
const connectDb = require("./src/db/db");
const { createServer } = require("http");
const initialSocketServer = require("./src/socket/socket.server");
const httpServer = createServer(app);

const PORT = ENV.PORT;

// Handle uncaught exceptions
process.on("uncaughtException", (error) => {
  logger.error(`Uncaught Exception: ${error.message}`, { stack: error.stack });
  process.exit(1);
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (reason, promise) => {
  logger.error(`Unhandled Rejection at: ${promise}, reason: ${reason}`);
  process.exit(1);
});

connectDb().catch((err) => {
  console.error(err);
  process.exit(1);
});

initialSocketServer(httpServer);

httpServer.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
