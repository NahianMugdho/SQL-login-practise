const pool = require("../config/db");
async function createInfo(user_id, name, info,role) {
    const [result] = await pool.query(
        'INSERT INTO info (user_id, name, info,role) VALUES (?, ?, ?,?)',
        [user_id, name, info,role]
    );
    return result.insertId;
}
async function getInfoByUser(user_id) {
    const [rows] = await pool.query(
        'SELECT * FROM info WHERE user_id = ?',
        [user_id]
    );
    return rows;
}
async function getAllInfo() {
    const [rows] = await pool.query('SELECT * FROM info');
    return rows;
}
async function getInfoForSupervisor(user_id) {
    const [rows] = await pool.query(
        'SELECT * FROM info WHERE role = 3 OR user_id = ? OR role = 2',[user_id]
    );
    return rows;
}
module.exports = { createInfo, getInfoByUser, getInfoForSupervisor, getAllInfo };
