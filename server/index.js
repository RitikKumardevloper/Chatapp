const express = require('express')
const app  = express()
const connectDB = require('./src/db/dbConfig')
const UserRoutes = require('./src/Routes/userRoutes')
const messageRoutes = require('./src/Routes/messageRoutes') 

const dotenv = require('dotenv');
dotenv.config();
app.use(express.json());
const PORT = process.env.PORT ;
connectDB();

app.post('/api/users', UserRoutes);
app.post     ('/api/messages', messageRoutes); 
app.listen(PORT,()=>{
    console.log(`server is running on http://localhost:${PORT}`)
    console.log(`database is connected successfully, {connected: true}`)
})  
app.get('/chats',(req,res)=>{
    res.send("API is running successfully")
})
