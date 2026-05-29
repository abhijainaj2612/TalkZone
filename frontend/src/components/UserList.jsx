import React, { useEffect, useState } from 'react'
import { ChatState } from '../Context/ChatProvider';

const UserList = () => {

      const [users, setUsers] = useState([]);
      const {setReciver, user} = ChatState();
      const [groups, setGroups] = useState([]);

      const handleSelectUser = (user) => {
        setReciver(user);
      }

    useEffect(() => {
        const response = async () => {
          try {
            const result = await fetch("http://localhost:5000/api/user/allusers");
            const data = await result.json();
            setUsers(data);
          } catch (error) {
            console.log(error);
          }

          try {
            const result = await fetch(`http://localhost:5000/api/groups/getgroups/${user._id}`);
            const data = await result.json();
            setGroups(data);
          } catch (error) {
            console.log(error);
          }

        };
        response(); 
      }, [user, groups]);

  return (
    <div className="w-64 p-4 bg-white text-gray-700 h-[88vh] overflow-y-auto">
      {/* Title */}
      <h2 className="text-3xl text-center font-bold mb-6">Users & Groups</h2>

      <div className="space-y-6">
        {/* Users Section */}
        <div>
          <div className="text-xl font-semibold text-gray-700 mb-4">Users</div>
          <div className="space-y-2">
            {users.map((user) => (
              <li
                onClick={() => handleSelectUser(user)}
                key={user._id}
                className="min-w-full text-lg rounded-lg bg-gray-700 text-white pl-4 py-2 cursor-pointer hover:bg-blue-600 hover:scale-105 transition-all duration-300 list-none"
              >
                {user.name}
              </li>
            ))}
          </div>
        </div>

        {/* Groups Section */}
        <div>
          <div className="text-xl font-semibold text-gray-700 mb-4">Groups</div>
          <div className="space-y-2">
            {groups.map((group) => (
              <li
                onClick={() => handleSelectUser(group)}
                key={group._id}
                className="min-w-full text-lg rounded-lg bg-gray-700 text-white pl-4 py-2 cursor-pointer hover:bg-green-600 hover:scale-105 transition-all duration-300 list-none"
              >
                {group.name}
              </li>
            ))}
          </div>
        </div>
      </div>
    </div>

  )
}

export default UserList