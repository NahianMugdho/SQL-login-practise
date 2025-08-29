const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/routes');
const protectedRoutes = require("./routes/protectedRoute");
const infoRoutes = require("./routes/infoRoutes");
// Routes
app.use('/auth', authRoutes);
app.use('/api', protectedRoutes);
app.use('/api/info', infoRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
