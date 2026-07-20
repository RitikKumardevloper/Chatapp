const express = require('express');
const router = express.Router();
const User = require('../models/User');

const {registerUser, LoginUser} = require('../Controller/UserController')

router.post('/register', registerUser);
router.post('/login', LoginUser);