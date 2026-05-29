const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');
const { generateToken } = require('../config/generateToken');


const registerUser = asyncHandler(async(req,res)=>{
    const {name, email, password} = req.body;
    if(!name || !email || !password){
        throw new Error("please  enter all fields");
    }

    const userExist = await User.findOne({email});

    if(userExist){
        res.status(400);
        throw new Error("User Already Exists");
    }

    const user = await User.create({
        name,
        email,
        password
    });

    if(user){
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id)
        })
    }
    else{
        res.status(400);
        throw new Error("Failed to register");
    }
});

const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id),
    });
  } else {
    res.status(401);
    throw new Error("Invalid Email or Password");
  }
});

const allUsers = asyncHandler(async (req, res) => {
  const { name } = req.query;

  

  try {
    const users = await User.find({ name: { $regex: name, $options: 'i' } });

    if (users.length === 0) {
      return res.status(404).json({ message: 'No users found' });
    }

    return res.status(200).json({ users });
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
});

const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find();
  res.status(200).json(users);
});
 

module.exports={ registerUser, authUser, allUsers, getUsers};