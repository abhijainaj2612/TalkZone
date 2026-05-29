import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

const ChatContext = createContext();

const ChatProvider = ({ children }) => {
  const [user, setUser] = useState();
  const [reciver, setReciver] = useState(null);


  const navigate = useNavigate();

  const socket = useMemo(() => {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      // console.log("userInfo", userInfo)
      const socket = io("http://localhost:5000", {
        withCredentials: true,
        extraHeaders: {
          authorization: `Bearer ${userInfo?.token}`
        }
      })
      socket.on('connect', () => {
        console.log("SOCKET CONNECTED")
      })

      return socket
    },
    []
  );
  useEffect(() => {
    return () => {
      socket?.disconnect();
    };
  }, [socket]);
  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    setUser(userInfo);

    // if (!userInfo) navigate('/login');
  }, [navigate]);

  return (
    <ChatContext.Provider
      value={{
        user,
        socket,
        reciver,
        setReciver
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const ChatState = () => {
  return useContext(ChatContext);
};

export default ChatProvider;
