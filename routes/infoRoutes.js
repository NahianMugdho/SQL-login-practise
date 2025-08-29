const express = require('express');
const router = express.Router();
const { addInfo, getInfo } = require('../controllers/infoController');
const { authenticate } = require('../middleware/auth');
router.post('/', authenticate, addInfo);
router.get('/', authenticate, getInfo);
module.exports = router;


