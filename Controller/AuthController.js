const User = require('../Models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// SignUp
const signup = async (req, res) => {
    try{
        const { email, username, password } = req.body;

        // Check user already exists
        const existingUser = await User.findOne({ email });
        if(existingUser){
            return res.status(400).json({
                message: "User already exists with this email!"
            });
        }

        // Create new user
        const newUser = new User({
            email,
            username,
            password
        });

        await newUser.save();

        // JWT token
        const token = jwt.sign(
            {
                userId: newUser._id,
                email: newUser.email,
                username: newUser.username
            },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        return res.status(201).json({
            message: "Account created successfully!",
            token,
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email
            }
        });

    } catch(err){
        return res.status(500).json({ message: err.message });
    }
};

const login = async (req, res) => {
    try{
        const { email, password } = req.body;

        // Check if user exists
        const user = await User.findOne({ email });
        if(!user){
            return res.status(400).json({  // ← Added return
                message: "Invalid email or password!"
            });
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid){
            return res.status(400).json({  // ← Added return
                message: "Invalid email or password!"
            });
        }

        // Generate token
        const token = jwt.sign(
            {
                userId: user._id,
                email: user.email,
                username: user.username,
            },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        return res.json({
            message: "Login Successful!",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            }
        });

    } catch(err){
        return res.status(500).json({ message: err.message });
    }
};

module.exports = { signup, login };