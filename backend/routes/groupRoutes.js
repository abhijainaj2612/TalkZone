const express = require('express');
const { createGroup, getAllGroups } = require('../controllers/groupControllers');

const router = express.Router();

router.post("/create", createGroup );
router.get("/getgroups/:loginid", getAllGroups);

module.exports = router;
