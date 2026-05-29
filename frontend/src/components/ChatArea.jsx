import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ChatState } from '../Context/ChatProvider';
import axios from "axios";

const ChatArea = () => {
  const [message, setMessage] = useState("");
  const [allMessage, setAllMessage] = useState([]);
  const { user, socket, reciver } = ChatState();
  const sender = user || {};
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [allMessage]);

  useEffect(() => {
    socket.on("messageReceived", (msg) => {
      if (msg.reciver === sender._id && msg.sender === reciver._id) {
        setAllMessage((preMsg) => [...preMsg, msg]);
      }
    })

    socket.on("groupMessageRecived", (msg) => {
      if (msg.reciver === reciver._id) {
        setAllMessage((preMsg) => [...preMsg, msg]);
      }
    })

  }, [socket, reciver])



  useEffect(() => {

    const fetchMessages = async () => {

      if (reciver.admin) {
        try {
          const result = await fetch(
            `http://localhost:5000/api/chat/${reciver._id}`
          );
          const data = await result.json();
          //  console.log(data);
          setAllMessage(data);
        } catch (error) {
          console.log(error);
        }
      }
      else {
        try {
          const result = await fetch(
            `http://localhost:5000/api/chat/${sender._id}/${reciver._id}`
          );
          const data = await result.json();
          //  console.log(data);
          setAllMessage(data);
        } catch (error) {
          console.log(error);
        }
      }

    };

    fetchMessages();
  }, [reciver, sender]);




  const handleSendBtn = async (e) => {
    e.preventDefault();

    if (message === '') {
      return;
    }
    if (!sender || !reciver) {
      console.log('Please select user')
      return;
    }

    const config = {
      headers: {
        "Content-type": "application/json",
      },
    };
    const data = {
      sender: sender._id,
      reciver: reciver._id,
      message,
    }
    const response = await axios.post(
      "http://localhost:5000/api/chat",
      data,
      config
    );
    if (reciver.admin) {
      data.users = reciver.users;
      socket?.emit("groupMessageSend", data)
    }
    else {
      socket?.emit("messageSend", data)
    }

    setAllMessage((preMsg) => [...preMsg, data]);
    setMessage('');
  }



  return (


    <>
      {/* Chat Area */}
      <div className="flex-1 flex flex-col p-6 bg-gray-100 rounded-lg h-[88vh]">
        <div className="flex justify-between items-center border-b pb-4 mb-6">
          <h2 className="text-2xl font-semibold text-gray-700">
            {reciver ? reciver.name : "Select a user"}
          </h2>
        </div>

        <div className="flex-1 bg-white rounded-lg shadow-md mb-6 flex flex-col overflow-hidden">
          {/* Message Container with Scroll */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 ">
            {/* Chat Messages */}
            {allMessage.map((msg) => (
              <div
                key={msg.sender}
                className={`flex items-start ${msg.sender === sender._id ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`${msg.sender === sender._id ? 'bg-blue-500' : 'bg-slate-600'
                    } text-white p-3 rounded-lg break-words shadow-md max-w-full sm:max-w-[300px] md:max-w-[500px] lg:max-w-[700px] xl:max-w-[900px]`}
                >
                  {msg.message}
                </div>

              </div>
            ))}
            {/* Scroll to the bottom */}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input and Send Button */}
        <form onSubmit={handleSendBtn}>
          <div className="flex items-center space-x-2 mt-4">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all duration-200"
            />
            <button
              type="submit"
              className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </>

  );
}

export default ChatArea;
