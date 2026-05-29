const Chat = require("../models/chatModel");

const saveMessage = async (req, res) => {
  const { sender, reciver, message } = req.body;

  const chat = await Chat.create({
    sender,
    reciver,
    message
  });
  if (chat) {
    res.status(201).json({
      message: 'chat save successfully'
    })
  }
  else {
    res.status(400);
    throw new Error("Failed to save");
  }
};


const getMessage = async (req, res) => {
  const a = req.params.a;
  const b = req.params.b;

  if (!a || !b) {
    return res.status(400).json({ message: "Sender and receiver must be provided" });
  }

  try {
    

    await Chat.updateMany(

      { sender: b, reciver: a },
      { $set: { isRead: true } }
    );

    const chats = await Chat.find({
      $or: [
        { sender: a, reciver: b },
        { sender: b, reciver: a }
      ]
    });
    res.status(200).json(chats);

  } catch (error) {
    res.status(500).json({ message: "Error retrieving messages", error: error.message });
  }
};


const getGroupChats = async(req,res) =>{
  const a = req.params.a;
  
  try {
    const chats = await Chat.find({
      reciver: a
    });
    res.status(200).json(chats);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving", error: error.message });
  }
  
}




module.exports = {
  saveMessage,
  getMessage,
  getGroupChats
};
