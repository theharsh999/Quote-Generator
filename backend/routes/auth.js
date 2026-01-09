const express = require('express');
const routes = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Login Route
routes.post('/login', async (req, res) => {
    const {username, password} = req.body;
    const user=await User.findOne({username});
    if(!user){
        return res.status(400).json({message: 'Invalid username or password'});
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid){
        return res.status(400).json({message: 'Invalid username or password'});
    }
    const token = jwt.sign({id: user._id}, 'secret', {expiresIn: '1h'});
    res.json({token, role: user.role});
});

// Signup Route
routes.post('/signup', async (req, res) => {
    const {username, password, role} = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({username, password: hashedPassword, role});
    await user.save();
    const token = jwt.sign({id: user._id}, 'secret', {expiresIn: '1h'});
    res.json({token, role: user.role});
});

module.exports = routes;