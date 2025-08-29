const pool = require('../config/db');

async function getUserByUsername(username) {
    const [rows] = await pool.query('SELECT * FROM users WHERE name = ?', [username]);
    return rows[0];
}

async function createUser(username, hashedPassword, role) {
    const [result] = await pool.query(
        'INSERT INTO users (name, password, role) VALUES (?, ?, ?)',
        [username, hashedPassword, role]
    );
    return result.insertId;
}

module.exports = { getUserByUsername, createUser };
