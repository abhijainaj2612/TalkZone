const mongoose = require('mongoose');

const connectDB = async ()=>{
   const connect = await mongoose.connect('mongodb://localhost:27017/chat-app');
   console.log('MongoDB Connected');
}

module.exports={connectDB}