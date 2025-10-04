require("dotenv").config();

// single source of truth for environment variables

const _config = {
  PORT: process.env.PORT || 3000,
  FRONTEND_URL: process.env.FRONTEND_URL,
  JWT_SECRET: process.env.JWT_SECRET,
  MONGODB_URI: process.env.MONGODB_URI,
  NODE_ENV: process.env.NODE_ENV,
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET
};

const ENV_DEV = process.env.NODE_ENV == "test";

const ENV = ENV_DEV ? _config : Object.freeze(_config);

module.exports = { ENV };
