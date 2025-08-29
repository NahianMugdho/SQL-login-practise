const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getUserByUsername, createUser } = require('../model/model');

async function register(req, res) {
    try {
        const { name, password, role } = req.body;  // এখানে name + passsword  + role লিখা  তাই json এ পাঠানোর সময়ে এই স্টাইলেই লিখতে হবে , অর্থাত 
        //{
  //"name": "testuser",
 // "password": "123456"
 // "role": 3
//} এই স্টাইলে পাঠাতে হবে

        const existingUser = await getUserByUsername(name);
        if (existingUser) {
            return res.status(400).json({ error: 'Username already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const userId = await createUser(name, hashedPassword, role);

        res.status(201).json({ message: 'User registered successfully', userId });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
}

async function login(req, res) {
    try {
        const { username, password } = req.body; // এখানে username + passsword  লিখা  তাই json এ পাঠানোর সময়ে এই স্টাইলেই লিখতে হবে , অর্থাত 
        //{
  //"username": "testuser",
 // "password": "123456"
//} এই স্টাইলে পাঠাতে হবে

        const user = await getUserByUsername(username);

        if (!user) return res.status(400).json({ error: 'User not found' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ error: 'Incorrect password' });

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
}

async function logout(req, res) {
    try {
        const user = req.user;
        res.json({ message: `User ${user.id} logged out successfully` });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
}

module.exports = { register, login, logout };
