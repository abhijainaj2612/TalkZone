import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { useNavigate, useParams } from 'react-router-dom';
import ChatArea from '../components/ChatArea';
import { ChatState } from '../Context/ChatProvider';
import UserList from '../components/UserList';

const Home = () => {
  const navigate = useNavigate();
  const { user,reciver } = ChatState();
  

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));

    if (!userInfo) navigate("/login");
  }, [navigate]);

  return (
    <>
      {user && <Header />}
    <div className="flex  bg-gray-100 overflow-hidden">
      <UserList/>
      {reciver && <ChatArea  key={reciver?._id}/>}
    </div>

    </>
  );
}

export default Home