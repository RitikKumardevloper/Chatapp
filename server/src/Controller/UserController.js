const express = require('express');
const router = express.Router();
const User = require('../models/User'); 

const registerUser = async(req,res)=>{
    const{name,email,password} = req.body;
    try{
        if(!name||!email||!password){
            throw new Error('Please provide all required fields');
        }
        else{
            const existingUser = await User.findOne({ email });
            if (existingUser) {
                throw new Error('User with this email already exists');
            }else{
                const newUser = new User({ username: name, email, password });
                response = await newUser.save();
                res.status(200).json({ message: 'User registered successfully', user: response });
            }
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}
const LoginUser = async(req,res)=>{
    const{email,password} = req.body;
    try{
        if(!email||!password){
            throw new Error('Please provide all required fields');
        }
        else{
            const existingUser = await User.findOne({ email });
            if (!existingUser) {
                throw new Error('User not found');
            }
            else if (existingUser.password !== password) {
                throw new Error('Invalid password');
            }
            res.status(200).json({ message: 'User logged in successfully', user: existingUser });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}
module.exports = { registerUser, LoginUser };