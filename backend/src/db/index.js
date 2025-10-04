const mongoose = require("mongoose");
const { ENV } = require("../configs/env");

async function connectDb() {
  try {
    await mongoose.connect(ENV.MONGODB_URI);
    console.log("db has been connected");
    // -- if you don't need error variable then don't use it
  } catch /* (error) */ {
    console.log("we got some error to connect db");
  }
}

module.exports = connectDb;
