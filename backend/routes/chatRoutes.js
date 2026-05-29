const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { saveMessage, getMessage, getGroupChats } = require('../controllers/chatControllers');

const router = express.Router();

router.post("/", saveMessage);
router.get("/:a/:b", getMessage);
router.get("/:a",  getGroupChats);


module.exports = router;