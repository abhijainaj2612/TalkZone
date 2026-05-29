const express = require('express');
var cors = require('cors');
const { connectDB } = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const chatRoutes = require('./routes/chatRoutes');
const groupRoutes = require('./routes/groupRoutes');
const { Server } = require('socket.io');
const { createServer } = require('http');
const { getMe } = require('./middleware/authMiddleware');

const app = express();
const server = createServer(app);
const userSession = {}

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  })
);

connectDB();
const port = 5000;

app.use(express.json());


const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  },
});


io.on("connection", async (socket) => {
  try {
    const [_, token] = socket?.handshake?.headers?.authorization?.split("Bearer ") || []
    const user = await getMe(token);
    
    if (userSession[user?._id]) {
      userSession[user._id].push(socket.id);
    } else {
      userSession[user._id] = [socket.id];
    }
    console.log(userSession);


    socket.on("messageSend", _data => {
      console.log("_data", _data)
      userSession[_data?.reciver]?.forEach(sId => {
        socket.to(sId).emit("messageReceived", _data)
      });
    });

    socket.on("groupMessageSend", _data => {
      console.log("_data", _data);
      console.log(userSession);
      _data.users?.forEach(Rid => {
        userSession[Rid]?.forEach(sId => {
          socket.to(sId).emit("groupMessageRecived", _data)
        })
      })
    })


    socket.on("disconnect", () => {
      console.log("User Disconnected", socket.id);
    });
  } catch (e) { }
});


app.use("/api/user", userRoutes);
app.use("/api/chat", chatRoutes);
app.use('/api/groups', groupRoutes);


app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found" });
});

server.listen(port, () => {
  console.log(`Server Started at ${port}`);
});
