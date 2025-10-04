const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const oAuth2 = require("../utils/googleAuth");
const { google } = require("googleapis");
const { ENV } = require("../configs/env");
// const AppError = require("../utils/AppError"); // you need this constructor for error handling

// [FIX]: you need to use next for error handling
async function registerUser(req, res /*, next */) {
  const {
    email,
    fullName: { firstName, secondName },
    password,
  } = req.body;

  // -- missing try catch block

  // -- move this usermodel to data access object (dao) folder for consistent way of using mongoose models
  const isEmailExist = await userModel.findOne({ email });
  if (isEmailExist) {
    // -- the error should pass to next function
    // return next(new AppError("Email already exist"))
    return res.status(400).json({
      message: "email alredy exist",
    });
  }

  // -- more this
  const hashPassword = await bcrypt.hash(password, 10);

  // -- move this usermodel to data access object (dao) folder for consistent way of using mongoose models
  const newUser = await userModel.create({
    email,
    fullName: {
      firstName,
      secondName,
    },
    password: hashPassword,
  });

  // -- move this to a utility function
  const token = jwt.sign({ id: newUser._id }, ENV.JWT_SECRET);
  res.cookie("token", token);

  res.status(201).json({
    message: "user register success",
    newUser,
  });
}

// [FIX]: you need to use next for error handling
async function loginUser(req, res /*, next */) {
  const { email, password } = req.body;

  // -- missing try catch block

  // -- move this usermodel to data access object (dao) folder
  const isUserExist = await userModel.findOne({ email });
  if (!isUserExist) {
    // -- the error should pass to next function
    // return next(new AppError("Email already exist"))
    return res.status(401).json({
      message: "User email not found",
    });
  }

  // -- move this to a utility function only for password operations
  const isPassword = await bcrypt.compare(password, isUserExist.password);

  if (!isPassword) {
    // -- the error should pass to next function
    // return next(new AppError("Email already exist"))
    return res.status(401).json({
      message: "invalid email or password",
    });
  }

  // -- move this to a utility function
  const token = jwt.sign({ id: isUserExist._id }, ENV.JWT_SECRET);
  res.cookie("token", token);

  res.status(200).json({
    message: "user login success",
    // (Optionally): create a unit function to keep this code clean
    user: {
      email: isUserExist.email,
      fullName: isUserExist.fullName,
      id: isUserExist._id,
    },
  });
}

// [FIX]: you need to use next for error handling
async function oAuth2Login(req, res /*, next */) {
  const code = req.query.code || req.body.code;
  try {
    // -- create a service for this OAuth2 logic which only gives user info
    const { tokens } = await oAuth2.getToken(code);
    oAuth2.setCredentials(tokens);

    const userDetails = google.oauth2({ version: "v2", auth: oAuth2 });
    const userRes = await userDetails.userinfo.get();
    const { email, name } = userRes.data;
    // == end

    let [firstName, ...rest] = name ? name.split(" ") : ["", ""];
    let secondName = rest.join(" ") || "";

    // -- need some improvements and cover this user model logic to dao
    let isUserExist = await userModel.findOne({ email });
    // -- fix naming convention which makes sense of variable
    if (!isUserExist) {
      isUserExist = await userModel.create({
        email,
        fullName: {
          firstName,
          secondName,
        },
      });
    }
    // == end

    // -- move logic to utility function
    const token = jwt.sign({ id: isUserExist._id }, ENV.JWT_SECRET);

    // -- add some option for a token (eg,. maxAge, httpOnly, secure, sameSite)
    res.cookie("token", token, {});

    res.status(201).json({
      message: "user register success",
      isUserExist,
    });
  } catch (error) {
    // -- when you push code, remember to remove console for cleaner
    console.log("auth login error", error);
    // -- you need to use next function with AppError for error handling
    res.status(500).json({ message: "Internal Server Error" });
  }
}

module.exports = { registerUser, loginUser, oAuth2Login };
