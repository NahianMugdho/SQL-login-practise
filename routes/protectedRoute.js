const express = require("express");
const { authenticate, authorize } = require("../middleware/auth");
const router = express.Router();

// Admin only
router.get("/admin/users", authenticate, authorize([1]), (req, res) => {
    res.json({ message: "Welcome Admin! Here is the user list." });
});

// Admin + Supervisor
router.get("/reports", authenticate, authorize([1,2]), (req, res) => {
    res.json({ message: "Reports available for Admin & Supervisor" });
});

// Any logged-in user
router.get("/profile", authenticate, (req, res) => {
    res.json({ message: `Hello user ${req.user.id}, this is your profile` });
});

module.exports = router;
