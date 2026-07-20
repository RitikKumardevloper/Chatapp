const express = require('express');
const router = express.Router();

// Import the controller functions
const { sendMessage, getMessages } = require('../Controller/MessageController');

// Define API endpoints
router.post('/send', sendMessage);
router.get('/history', getMessages);

module.exports = router;
