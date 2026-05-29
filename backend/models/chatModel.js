const mongoose = require("mongoose");

const chatModel = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
    },
    reciver: {
      type: mongoose.Schema.Types.ObjectId,
    },
    message: {
      type: String,
    },
    isRead: {
      type: Boolean,
      default: false
    }
  }
);

const Chat = mongoose.model("Chat", chatModel);

module.exports = Chat;
