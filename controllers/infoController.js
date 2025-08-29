const { createInfo, getInfoByUser, getInfoForSupervisor, getAllInfo } = require("../model/infoModel");
async function addInfo(req, res) {
    try {
        const user_id = req.user.id;
        const role = req.user.role;
        const { name, info } = req.body;
        const id = await createInfo(user_id, name, info,role);
        res.status(201).json({ message: "Info added successfully", id });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
}
async function getInfo(req, res) {
    try {
        const role_id = req.user.role;
        const user_id = req.user.id;

        let data;
        if (role_id === 1) {
            data = await getAllInfo(); // Admin
        } else if (role_id === 2) {
            data = await getInfoForSupervisor(user_id); // Supervisor
        } else {
            data = await getInfoByUser(user_id); // User
        }

        res.json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
}
module.exports = { addInfo, getInfo };
