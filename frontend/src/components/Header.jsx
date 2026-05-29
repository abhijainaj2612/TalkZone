import React, { useEffect, useState } from 'react'
import { ChatState } from '../Context/ChatProvider';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Header = () => {

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [profileDrawerOpen, setProfileDrawerOpen] = useState(false);
  const { user } = ChatState();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [searchResult, setSearchResult] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [groupName, setGroupName] = useState('');
  const [validation, setValidation] = useState('');

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
    setSelectedUsers([]);
  };

  const toggleProfileDrawer = () => {
    setProfileDrawerOpen(!profileDrawerOpen);
  };

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  const handleSelectForGroup = (user) => {
    setSelectedUsers((prev) => {
      const updatedSet = new Set(prev);
      if (updatedSet.has(user)) {
        updatedSet.delete(user);
      } else {
        updatedSet.add(user);
      }
      
      return [...updatedSet];
    });
  };

  const handleCreateGroup = async() => {
    const allUsers = selectedUsers.map((user) => {
      return user._id;
    });


    if(groupName===''){
      setValidation('please enter group name');
      return;
    }

    if(allUsers.length < 1){
      setValidation('please select users');
      return;
    }
     
    try {
      const config = {
        headers: {
          "Content-type": "application/json",
        },
      };
      const response = await axios.post(
        "http://localhost:5000/api/groups/create",
        {
          name: groupName,
          admin: [user._id],
          users: [...allUsers, user._id]
        },
        config
      );
      const data = response.data;
      console.log(data);
      setSearch('');
      setGroupName('');
      setValidation('');
    } catch (error) {
      console.log(error);
    }

  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await fetch(`http://localhost:5000/api/user/register?name=${search}`);
        const data = await result.json();
        setSearchResult(data.users);

      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, [search]);



  return (
    <>
      <header className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg ">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleDrawer}
            className="p-2 rounded-full bg-white text-blue-600 hover:bg-gray-200 transition-all pb-3"
          >
            <i className="fas fa-search text-xl"></i>
            <span className="ml-2 text-sm">Create Group</span>
          </button>
        </div>

        {/* Center Section */}
        <div className="flex-1 text-center">
          <div className="text-2xl font-semibold">Chat App</div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          <button className="p-2 rounded-full bg-white text-yellow-500 hover:bg-gray-200 transition-all pb-3">
            <i className="fas fa-bell text-xl"></i>
            <span className="ml-2 text-sm">Notifications</span>
          </button>
          <button
            onClick={toggleProfileDrawer}
            className="p-2 rounded-full bg-white text-gray-600 hover:bg-gray-200 transition-all pb-3 pr-4"
          >
            <i className="fas fa-user text-xl"></i>
            <span className="ml-2 text-sm">Profile</span>
          </button>
        </div>
      </header>

      {/* Drawer for creating a group */}
      <div
        className={`fixed inset-0 bg-gray-800 bg-opacity-50 z-50 transition-transform duration-300 ${drawerOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="w-64 bg-gray-700 h-full p-6 rounded-r-lg">
          <div className='flex'>
            <input
              type="text"
              placeholder="Group Name"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              className="w-full p-3 mb-4 bg-gray-600 text-white rounded-lg"
            />
            <button
              onClick={handleCreateGroup}
              className='p-3 mb-4 ml-2 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-lg hover:bg-gradient-to-l transition-colors'
            >
              <span>Create</span>
            </button>
          </div>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-3 mb-4 bg-gray-600 text-white rounded-lg"
          />
          <div className="text-red-600">{validation}</div>

          <button
            onClick={toggleDrawer}
            className="p-2 mt-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all"
          >
            <span>Close Drawer</span>
          </button>

          {searchResult.map((user) => (
            <li
              key={user._id}
              onClick={() => handleSelectForGroup(user)}
              className={`min-w-full text-lg rounded-lg text-white pl-4 py-2 cursor-pointer hover:bg-gray-600 transition-colors list-none
             ${selectedUsers.includes(user) ? "bg-blue-600" : "bg-gray-700"}`}
            >
              <p className="p-1 px-3 capitalize">{user.name}</p>
            </li>
          ))}
        </div>
      </div>

      {/* Profile Drawer */}
      <div
        className={`fixed inset-0 bg-gray-800 bg-opacity-50 z-50 transition-transform duration-300 ${profileDrawerOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="w-80 bg-gray-700 h-full p-6 rounded-l-lg">
          <h3 className="text-xl text-white mb-4">Profile</h3>
          <div className="text-center mb-6">
            <h4 className="text-lg text-white mb-2">{user?.name}</h4>
            <p className="text-gray-300">{user?.email}</p>
          </div>
          <button
            onClick={toggleProfileDrawer}
            className="w-full p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all"
          >
            <span>Close Profile</span>
          </button>
          <button
            onClick={logoutHandler}
            className="w-full p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 mt-4 transition-all"
          >
            <span>Log Out</span>
          </button>
        </div>
      </div>
    </>


  );
}

export default Header