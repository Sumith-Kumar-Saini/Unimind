const path = require("path");
const aiResponse = require("../services/ai.service");

async function handleUpload(req, res /* next */) {
  try {
    if (!req.file) {
      // -- use next function for error handling
      return res.status(400).json({ error: "File is required" });
    }

    // -- cover this file logic to utils functions - and return AI Response
    const filePath = req.file.path;
    const files = req.file;
    const ext = path.extname(req.file.originalname).toLowerCase();

    let prompt;

    // Decide prompt based on file type
    if (ext === ".xls" || ext === ".xlsx") {
      prompt = req.body.prompt || "Summarize this Excel file";
    } else if (ext === ".pdf") {
      prompt = req.body.prompt || "Summarize this PDF document";
    } else if (ext === ".doc" || ext === ".docx") {
      prompt = req.body.prompt || "Summarize this Word document";
    } else {
      prompt = req.body.prompt || "Summarize this document";
    }

    const aiRes = await aiResponse.docsReading({
      file: filePath,
      files,
      prompt,
    });
    // == end

    res.status(200).json({
      message: "file data",
      aiRes,
    });
  } catch (err) {
    // -- use next function for error handling
    console.error("handleUpload error:", err);
    res.status(500).json({ error: err.message });
  }
}

module.exports = { handleUpload };
