const chatModel = require("../models/chat.model");
const { chatTitleGenerator } = require("../services/ai.service");

async function creteChatTitle(req, res /*, next */) {
  const firstMsg = req.body.msg;
  const user = req.user;
  // this method is good, clean and consistent 
  // -- but if you didn't change title then use const
  let title = await chatTitleGenerator(firstMsg);

  if (!firstMsg || firstMsg.trim() === "") {
    // -- use next function for consistent error handling
    return res.status(400).json({ message: "firstMsg is required" });
  }

  // -- move logic to dao
  const chat = await chatModel.create({
    user: user._id,
    title,
  });
  // console.log(chat);
  return res.json({
    message: "title ganrated",
    title,
    chatId: chat._id,
    user: user._id,
  });
}

module.exports = { creteChatTitle };
