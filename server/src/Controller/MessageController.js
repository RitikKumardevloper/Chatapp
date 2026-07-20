const Message = require('../models/Message');

// Handles sending a new message
const     sendMessage = async (req, res) => {
    const { sender, receiver, content } = req.body;
    try {
        if (!sender || !receiver || !content) {     
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        const newMessage = new Message({ sender, receiver, text: content });
        const savedMessage = await newMessage.save();
        
        return res.status(200).json({ message: 'Message sent successfully', data: savedMessage });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }   
};

// Handles fetching old chat history between two users
const getMessages = async (req, res) => {
    const { sender, receiver } = req.query;
    try {
        if (!sender || !receiver) {
            return res.status(400).json({ message: 'Please provide both sender and receiver' });
        }   
        
        const messages = await Message.find({
            $or: [
                { sender, receiver },
                { sender: receiver, receiver: sender }
            ]
        }).sort({ timestamp: 1 });
        
        return res.status(200).json({ messages });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = { sendMessage, getMessages };
