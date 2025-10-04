const { Router } = require("express");
const { handleUpload } = require("../controllers/msg.controller");
const { authUser } = require("../middlewares/auth.middlware");

const upload = require("multer")({ dest: "uploads/" });
const router = Router();

router.post("/", authUser, upload.single("file"), handleUpload);


module.exports = router;
