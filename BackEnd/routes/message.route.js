const express = require("express");

const authMiddlerWare = require("../middlewares/auth.middleware");
const {
  messageSender,
  getMessages,
} = require("../controllers/message.controller");
const router = express.Router();

router.post("/send/:receiverId", authMiddlerWare, messageSender);

router.get("/get-messages/:otherParticipantId", authMiddlerWare, getMessages);

module.exports = router;
