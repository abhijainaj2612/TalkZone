const express = require('express');
const { registerUser, authUser, allUsers, getUsers, } = require('../controllers/userControllers');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/register').post(registerUser).get( allUsers);
router.post("/login", authUser);
router.get("/allusers" , getUsers);

module.exports = router;