const messageModel = require("../models/message.model.js");
const conversationModel = require("../models/conversation.model.js");
const asyncHandler = require("../utilities/asyncHandler.utility.js");
const errorHandler = require("../utilities/errorHandler.utility.js");
const { io, getSocketId } = require("../socket/socket.js");

const messageSender = asyncHandler(async (req, res, next) => {
  const senderId = req.user._id;
  const receiverId = req.params.receiverId;
  const message = req.body.message;

  if (!senderId || !receiverId || !message) {
    return next(new errorHandler("All fields are required!!", 400));
  }
  let conversation = await conversationModel.findOne({
    participants: { $all: [senderId, receiverId] },
  });

  if (!conversation) {
    conversation = await conversationModel.create({
      participants: [senderId, receiverId],
    });
  }

  const newMessage = await messageModel.create({
    senderId,
    receiverId,
    message,
  });

  if (newMessage) {
    conversation.messages.push(newMessage._id);
    await conversation.save();
  }

  const receiverSocketId = getSocketId(receiverId);
  if (receiverSocketId) {
    io.to(receiverSocketId).emit("newMessage", newMessage);
  }

  res.status(200).json({
    success: true,
    responseData: newMessage,
  });
});

const getMessages = asyncHandler(async (req, res, next) => {
  const myId = req.user._id;
  const otherParticipantId = req.params.otherParticipantId;

  if (!myId || !otherParticipantId) {
    return next(new errorHandler("All fields are required", 400));
  }

  const conversation = await conversationModel
    .findOne({
      participants: { $all: [myId, otherParticipantId] },
    })
    .populate("messages");

  if (!conversation) {
    return res.status(200).json({
      success: true,
      responseData: {
        participants: [myId, otherParticipantId],
        messages: [],
      },
    });
  }

  res.status(200).json({
    success: true,
    responseData: conversation,
  });
});

module.exports = {
  messageSender,
  getMessages,
};
