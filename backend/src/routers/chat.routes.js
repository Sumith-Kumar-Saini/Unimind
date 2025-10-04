const { Router } = require("express");
const router = Router();
const chatController = require("../controllers/chat.controller");
const { authUser } = require("../middlewares/auth.middlware");

// no validation
router.post("/", authUser, chatController.creteChatTitle);

module.exports = router;
