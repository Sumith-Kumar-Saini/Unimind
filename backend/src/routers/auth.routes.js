const { Router } = require("express");
const router = Router();
const catchAsync = require("../utils/catchAsync");
const authController = require("../controllers/auth.controller");

// no validations added
// use catch async for known promise based errors
router.post("/register", catchAsync(authController.registerUser));
router.post("/login", catchAsync(authController.loginUser));

// Google OAuth2
router.get("/loginOauth2", catchAsync(authController.oAuth2Login));

module.exports = router;
