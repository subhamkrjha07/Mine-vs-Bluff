// server/index.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json()); // To parse JSON bodies

// Basic test route
app.get('/api/test', (req, res) => {
  res.json({ message: "Hello from the ARISTA backend!" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});