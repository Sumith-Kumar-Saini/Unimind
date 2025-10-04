const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

async function authUser(req, res, next) {
  const { token } = req.cookies;

  if (!token) {
    // -- use next function for error handling
    return res.status(401).json({
      message: "unauthorized login first",
    });
  }

  try {
    // -- move jwt logic to utils functions
    const decode = jwt.verify(token, ENV.JWT_SECRET);
    // -- create dao constructor for consistent way of doing CRUD with models
    const user = await userModel.findOne({ id: decode._id });
    req.user = user;

    next();
  } catch (error) {
    // -- use next function for error handling
    res.status(401).json({ message: "Unauthorized" });
  }
}

module.exports = { authUser };
